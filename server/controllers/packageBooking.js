const { PackageBooking,Customer ,TravelPackage } = require("../models");
const { trace } = require("../routes/customer");
exports.bookPackage = async (req, res) => {
  const t = await TravelPackage.sequelize.transaction();

  try {
    const { package_id, seats_booked, travel_date } = req.body;
    const customer_id = req.customer.customer_id;

    if (!travel_date) {
      return res.status(400).json({ message: "Travel date is required" });
    }

    const pkg = await TravelPackage.findOne({where:{package_id},transaction:t});

    if (!pkg) {
      await t.rollback();
      return res.status(404).json({ message: "Package not found" });
    }

    if (pkg.seats_available < seats_booked) {
      await t.rollback();
      return res.status(400).json({
        message: `Only ${pkg.seats_available} seats available`
      });
    }
    await PackageBooking.create({
      customer_id,
      package_id,
      travel_date,
      seats_booked
    }, { transaction: t });

    pkg.seats_available -= seats_booked;
    await pkg.save({ transaction: t });

    await t.commit();
    res.json({ message: "Package booked successfully" });

  } catch (err) {
    await t.rollback();
    res.status(500).json({ error: err.message });
  }
};


exports.getMyBooking=async(req,res)=>{
  try{
    const booking=await PackageBooking.findOne({where:{customer_id:req.customer.customer_id},include:[{
          model: TravelPackage,
          as: "travelPackage"  
        }]});
    if(!booking){
      return res.status(404).json({message:"booking not found"});
    }
  res.json(booking);
  }catch(err){
   res.status(500).json({ error: err.message });
  }
}

exports.getAllBooking=async(req,res)=>{
  try{
    const bookings= await PackageBooking.findAll({include: [
    { model: TravelPackage, as: "travelPackage" },  
    { model: Customer, as: "customer" }            
  ]});
    res.status(200).json(bookings);
  }catch(err){
   res.status(500).json({ error: err.message });
  }
}

exports.getBookingById = async (req, res) => {
  try {
    const booking = await PackageBooking.findOne({where:{booking_id:req.params.id}});
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.updateBooking=async(req,res)=>{
  const t= await PackageBooking.sequelize.transaction();
  try{
    const {seats_booked, travel_date} = req.body;
    const booking = await PackageBooking.findOne({where : {booking_id:req.params.id},transaction:t});
    if(!booking){
      await t.rollback();
      return res.status(404).json({message:"the booking is not found"});
    }
    const pkg = await TravelPackage.findOne({where:{package_id:booking.package_id},transaction:t});
    if(!pkg){
      await t.rollback();
      return res.status(404).json({message:"the booking is not found"});
    }
    const seatdiff= seats_booked - booking.seats_booked;
    if(seatdiff>0 && pkg.seats_available<seatdiff){
      await t.rollback();
      return res.status(400).json({message:"Not enough seats"});

    }
    pkg.seats_available -= seatdiff;
    await pkg.save({transaction:t});
    booking.seats_booked=seats_booked;
    if(travel_date){
      booking.travel_date=travel_date;
    }
    await booking.save({transaction:t});

    await t.commit();
    res.json({message:"Booking updated Successfully"});
  }catch(err){
    await t.rollback();
    res.status(500).json({ error: err.message });
  }
}

exports.cancelBooking=async(req,res)=>{
  const t= await PackageBooking.sequelize.transaction();
  try{
    const booking= await PackageBooking.findOne({where:{booking_id:req.params.id},transaction:t});
    if(!booking){
      await t.rollback();
      return res.json({message:"not found"})
    }
    const pkg= await TravelPackage.findOne({where:{package_id:booking.package_id},transaction:t});
    pkg.seats_available += booking.seats_booked;
     await pkg.save({transaction:t})
    await booking.destroy({transaction:t});
    res.json(booking);
    
  }catch(err){
    await t.rollback();
    res.status(500).json({ error: err.message });
  }
}

exports.deleteBooking =async(req,res)=>{
  try {
    const deleted = await PackageBooking.destroy({
      where: { booking_id: req.params.id }
    });

    if (!deleted) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json({ message: "Booking deleted permanently" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

