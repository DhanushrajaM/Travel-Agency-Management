const{TravelPackage,PackageBooking}=require("../models");

exports.bookingPackage=async(req,res)=>{
    const t =await TravelPackage.sequelize.transaction();
    const {package_id,travel_date,seats_booked}=req.body;
    const customer_id=req.customer.customer_id;
}