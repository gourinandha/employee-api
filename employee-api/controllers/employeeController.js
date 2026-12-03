const Employee = require("../models/employee");

// POST /api/employees
exports.createEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.create(req.body);

    res.status(201).json({
      success: true,
      message: "Employee created successfully",
      data: employee
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/employees
exports.getEmployees = async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.max(Number(req.query.limit) || 10, 1);
    const filter = {};

    // Search by name or email
    if (req.query.search) {
      const search = req.query.search;
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } }
      ];
    }

    if (req.query.department) {
      filter.department = req.query.department;
    }

    // Example: ?salary[lte]=50000
    if (req.query["salary[lte]"]) {
      filter.salary = { $lte: Number(req.query["salary[lte]"]) };
    }

    // Example: ?sort=salary,-createdAt
    const sort = {};
    if (req.query.sort) {
      for (const field of req.query.sort.split(",")) {
        if (field.startsWith("-")) {
          sort[field.slice(1)] = -1;
        } else {
          sort[field] = 1;
        }
      }
    }

    const employees = await Employee.find(filter)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Employee.countDocuments(filter);

    res.status(200).json({
      success: true,
      message: "Employees fetched successfully",
      data: employees,
      pagination: { page, limit, total }
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/employees/:id
exports.getEmployeeById = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Employee fetched successfully",
      data: employee
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/employees/:id
exports.updateEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: employee
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/employees/:id
exports.deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Employee deleted successfully",
      data: employee
    });
  } catch (error) {
    next(error);
  }
};