module.exports = (sequelize, DataTypes) => {
  const Customer = sequelize.define("Customer", {
    customer_id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
   },
    full_name:{
        type:DataTypes.STRING(100),
        allowNull:false
    },
    email:{
       type:DataTypes.STRING(100),
        allowNull:false,
        unique:true
    },
    password:{
         type:DataTypes.STRING(100),
        allowNull:false
    },
    phone:{
        type:DataTypes.STRING(100),
        allowNull:false,
        unique:true
    },
    passport_no: {
      type: DataTypes.STRING(20),
      unique:true
    },
    nationality: {
      type: DataTypes.STRING(50)
    },
    DOB:{
        type: DataTypes.DATEONLY
    },
    address: {
      type: DataTypes.TEXT
    },
    food_preference: {
      type: DataTypes.STRING(50)
    },
    special_assistance: {
      type: DataTypes.TEXT
    }
  }, {
    timestamps: false
  });

  Customer.associate = function (models) {
    if (models.PackageBooking) {
      Customer.hasMany(models.PackageBooking, {
        foreignKey: "customer_id",
        as: "bookings",
      });
    }
  };

  return Customer;
};
