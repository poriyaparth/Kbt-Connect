/**
 * applicationController.js — Application Controller
 *
 * Handles job application operations:
 * - applyToCompany:      Student applies to a company (with duplicate check)
 * - getMyApplications:   Student views their own applications
 * - getAllApplications:   Admin views all applications (with filters)
 * - updateStatus:        Admin updates application status
 */

const Application = require('../models/Application');
const Company = require('../models/Company');
const sendEmail = require('../utils/sendEmail');

/**
 * applyToCompany — Student applies to a company
 *
 * @route   POST /api/applications
 * @access  Student only
 *
 * Checks:
 * 1. Company exists
 * 2. Student hasn't already applied to this company
 * 3. Application deadline hasn't passed
 * 4. Student meets CGPA eligibility
 */
const applyToCompany = async (req, res) => {
  try {
    const { companyId } = req.body;

    if (!companyId) {
      return res.status(400).json({ message: 'Company ID is required' });
    }

    // Check if the company exists
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    // Check if the application deadline has passed
    if (new Date(company.lastDate) < new Date()) {
      return res.status(400).json({ message: 'Application deadline has passed' });
    }

    // Check CGPA eligibility
    if (req.user.cgpa < company.eligibilityCgpa) {
      return res.status(400).json({
        message: `Minimum CGPA of ${company.eligibilityCgpa} is required. Your CGPA: ${req.user.cgpa}`,
      });
    }

    // Check for duplicate application
    const existingApplication = await Application.findOne({
      studentId: req.user._id,
      companyId: companyId,
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied to this company' });
    }

    // Create the application
    const application = await Application.create({
      studentId: req.user._id,
      companyId: companyId,
    });

    // Populate company details before sending response
    const populatedApp = await Application.findById(application._id)
      .populate('companyId', 'companyName role package location');

    // Send email notification (non-blocking)
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 8px;">
        <h2 style="color: #0066FF; border-bottom: 2px solid #0066FF; padding-bottom: 10px;">Application Received</h2>
        <p>Hi ${req.user.name},</p>
        <p>Your application for the position of <strong>${company.role}</strong> at <strong>${company.companyName}</strong> has been successfully submitted.</p>
        <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #0066FF; margin: 20px 0;">
          <strong>Application Details:</strong>
          <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
            <tr>
              <td style="padding: 5px 0; font-weight: bold; width: 120px;">Company:</td>
              <td style="padding: 5px 0;">${company.companyName}</td>
            </tr>
            <tr>
              <td style="padding: 5px 0; font-weight: bold;">Position/Role:</td>
              <td style="padding: 5px 0;">${company.role}</td>
            </tr>
            <tr>
              <td style="padding: 5px 0; font-weight: bold;">Package:</td>
              <td style="padding: 5px 0;">${company.package}</td>
            </tr>
            <tr>
              <td style="padding: 5px 0; font-weight: bold;">Location:</td>
              <td style="padding: 5px 0;">${company.location}</td>
            </tr>
            <tr>
              <td style="padding: 5px 0; font-weight: bold;">Applied Date:</td>
              <td style="padding: 5px 0;">${new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' })}</td>
            </tr>
          </table>
        </div>
        <p>The placement cell and the company recruitment team will review your application. We will notify you of any updates on your application status.</p>
        <p>Good luck!</p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 25px 0;" />
        <p style="font-size: 12px; color: #777; text-align: center;">Best Regards,<br /><strong>The KBT-Connect Placement Team</strong></p>
      </div>
    `;

    sendEmail({
      to: req.user.email,
      subject: `Application Submitted: ${company.companyName} - ${company.role}`,
      html: emailHtml,
    });

    res.status(201).json(populatedApp);
  } catch (error) {
    console.error('Apply error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * getMyApplications — Get the current student's applications
 *
 * @route   GET /api/applications/my
 * @access  Student only
 *
 * Returns all applications by the logged-in student, with company details.
 */
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ studentId: req.user._id })
      .populate('companyId', 'companyName role package location lastDate')
      .sort({ appliedDate: -1 });

    res.json(applications);
  } catch (error) {
    console.error('Get my applications error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * getAllApplications — Get all applications (admin view)
 *
 * @route   GET /api/applications
 * @access  Admin only
 *
 * Supports filtering by:
 *   - status: filter by application status
 *   - companyId: filter by specific company
 *   - page, limit: pagination
 */
const getAllApplications = async (req, res) => {
  try {
    const { status, companyId, page = 1, limit = 10 } = req.query;

    const filter = {};

    if (status) {
      filter.status = status;
    }

    if (companyId) {
      filter.companyId = companyId;
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const total = await Application.countDocuments(filter);

    const applications = await Application.find(filter)
      .populate('studentId', 'name email prn department year cgpa')
      .populate('companyId', 'companyName role package location')
      .sort({ appliedDate: -1 })
      .skip(skip)
      .limit(limitNum);

    res.json({
      data: applications,
      currentPage: pageNum,
      totalPages: Math.ceil(total / limitNum),
      totalApplications: total,
    });
  } catch (error) {
    console.error('Get all applications error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * updateStatus — Update an application's status
 *
 * @route   PUT /api/applications/:id/status
 * @access  Admin only
 *
 * Allowed statuses: Applied, Under Review, Selected, Rejected
 */
const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ['Applied', 'Under Review', 'Selected', 'Rejected'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: `Invalid status. Allowed: ${allowedStatuses.join(', ')}`,
      });
    }

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    application.status = status;
    await application.save();

    const updatedApp = await Application.findById(application._id)
      .populate('studentId', 'name email prn department')
      .populate('companyId', 'companyName role package');

    // Send email notification based on status (non-blocking)
    if (updatedApp && updatedApp.studentId && updatedApp.studentId.email) {
      let emailSubject = '';
      let emailBodyHeader = '';
      let emailBodyMessage = '';
      let headerColor = '#0066FF'; // Default blue

      if (status === 'Under Review') {
        emailSubject = `Application Status Update: Under Review - ${updatedApp.companyId.companyName}`;
        emailBodyHeader = 'Application Under Review';
        emailBodyMessage = `Your application for the position of <strong>${updatedApp.companyId.role}</strong> at <strong>${updatedApp.companyId.companyName}</strong> has been moved to <strong>Under Review</strong> by our placement cell. We will keep you posted on any further updates.`;
        headerColor = '#F5A623'; // Orange
      } else if (status === 'Selected') {
        emailSubject = `Congratulations! You are Selected at ${updatedApp.companyId.companyName} 🎉`;
        emailBodyHeader = 'Congratulations! You are Selected 🎉';
        emailBodyMessage = `We are thrilled to inform you that you have been <strong>Selected</strong> for the position of <strong>${updatedApp.companyId.role}</strong> at <strong>${updatedApp.companyId.companyName}</strong>! The placement team will reach out to you shortly with details regarding the next steps and join formalities.`;
        headerColor = '#28A745'; // Green
      } else if (status === 'Rejected') {
        emailSubject = `Application Update: ${updatedApp.companyId.companyName}`;
        emailBodyHeader = 'Application Status Update';
        emailBodyMessage = `Thank you for taking the time to apply and participate in the recruitment process for the position of <strong>${updatedApp.companyId.role}</strong> at <strong>${updatedApp.companyId.companyName}</strong>. Unfortunately, the company has decided to proceed with other profiles at this stage. Keep your spirits high and continue applying to other opportunities. We are here to support you!`;
        headerColor = '#DC3545'; // Red
      }

      if (emailSubject) {
        const emailHtml = `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 8px;">
            <h2 style="color: ${headerColor}; border-bottom: 2px solid ${headerColor}; padding-bottom: 10px;">${emailBodyHeader}</h2>
            <p>Hi ${updatedApp.studentId.name},</p>
            <p>${emailBodyMessage}</p>
            <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid ${headerColor}; margin: 20px 0;">
              <strong>Application Status:</strong>
              <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
                <tr>
                  <td style="padding: 5px 0; font-weight: bold; width: 120px;">Company:</td>
                  <td style="padding: 5px 0;">${updatedApp.companyId.companyName}</td>
                </tr>
                <tr>
                  <td style="padding: 5px 0; font-weight: bold;">Position/Role:</td>
                  <td style="padding: 5px 0;">${updatedApp.companyId.role}</td>
                </tr>
                <tr>
                  <td style="padding: 5px 0; font-weight: bold;">Package:</td>
                  <td style="padding: 5px 0;">${updatedApp.companyId.package}</td>
                </tr>
                <tr>
                  <td style="padding: 5px 0; font-weight: bold;">Current Status:</td>
                  <td style="padding: 5px 0;"><span style="color: ${headerColor}; font-weight: bold;">${status}</span></td>
                </tr>
              </table>
            </div>
            <p>You can check more details by logging into your student dashboard.</p>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 25px 0;" />
            <p style="font-size: 12px; color: #777; text-align: center;">Best Regards,<br /><strong>The KBT-Connect Placement Team</strong></p>
          </div>
        `;

        sendEmail({
          to: updatedApp.studentId.email,
          subject: emailSubject,
          html: emailHtml,
        });
      }
    }

    res.json(updatedApp);
  } catch (error) {
    console.error('Update status error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  applyToCompany,
  getMyApplications,
  getAllApplications,
  updateStatus,
};
