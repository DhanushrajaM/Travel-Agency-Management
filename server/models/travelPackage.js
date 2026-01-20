module.exports=(sequelize,DataTypes)=>{
    const TravelPackage=sequelize.define("TravelPackage",{
        package_id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        package_name:DataTypes.STRING,
        destination:DataTypes.STRING,
        duration_days:DataTypes.INTEGER,
        price:DataTypes.DECIMAL(10,2),
        seats_available:DataTypes.INTEGER,
        description:DataTypes.TEXT,
        created_by: DataTypes.INTEGER
    });
     TravelPackage.associate = (models) => {
    TravelPackage.hasMany(models.PackageBooking, {
      foreignKey: "package_id",
      as: "bookings",
    });
  };
    return TravelPackage;
};