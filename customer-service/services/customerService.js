const { Customer } = require('../models/Customer');

module.exports = {

  // CREATE

  async CreateCustomer(call, callback) {

    try {

      const customer = await Customer.create({

        name: call.request.name,

        email: call.request.email,

        phone: call.request.phone
      });

      callback(null, customer);

    } catch (error) {

      callback(error);
    }
  },


  // GET ONE

  async GetCustomer(call, callback) {

    try {

      const customer =
        await Customer.findByPk(call.request.id);

      if (!customer) {

        return callback({

          code: 5,

          message: "Customer not found"
        });
      }

      callback(null, customer);

    } catch (error) {

      callback(error);
    }
  },


  // GET ALL

  async GetAllCustomers(call, callback) {

    try {

      const customers =
        await Customer.findAll();

      callback(null, { customers });

    } catch (error) {

      callback(error);
    }
  },


  // UPDATE

  async UpdateCustomer(call, callback) {

    try {

      const customer =
        await Customer.findByPk(call.request.id);

      if (!customer) {

        return callback({

          code: 5,

          message: "Customer not found"
        });
      }

      customer.name = call.request.name;

      customer.email = call.request.email;

      customer.phone = call.request.phone;

      await customer.save();

      callback(null, customer);

    } catch (error) {

      callback(error);
    }
  },


  // DELETE

  async DeleteCustomer(call, callback) {

    try {

      const customer =
        await Customer.findByPk(call.request.id);

      if (!customer) {

        return callback({

          code: 5,

          message: "Customer not found"
        });
      }

      await customer.destroy();

      callback(null, {

        message: "Customer deleted successfully"
      });

    } catch (error) {

      callback(error);
    }
  }

};