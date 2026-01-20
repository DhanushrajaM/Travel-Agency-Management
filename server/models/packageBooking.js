module.exports=(sequelize,DataTypes)=>{
    const PackageBooking=sequelize.define("PackageBooking",{
        booking_id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        customer_id:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        package_id:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        travel_date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        seats_booked:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        booking_date:{
            type:DataTypes.DATE,
            defaultValue:DataTypes.NOW
        }
    });

     PackageBooking.associate = (models) => {
    PackageBooking.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "customer",
    });

    PackageBooking.belongsTo(models.TravelPackage, {
      foreignKey: "package_id",
      as: "travelPackage",
    });
  };

    return PackageBooking;
}