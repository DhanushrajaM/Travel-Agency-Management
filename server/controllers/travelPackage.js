const{TravelPackage} =require('../models');

exports.createPackage=async(req,res)=>{
    try {
        const staff_id=req.user.staff_id;
    const package=req.body;
    const newPackage= await TravelPackage.create({
         ...package,
         created_by:staff_id
    })
    res.status(201).json(newPackage);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getAllPackages=async(req,res)=>{
    try{
       const packages=await TravelPackage.findAll();
       res.status(200).json(packages);
    }catch(err){
        res.status(500).json({ error: err.message });
    }
}

exports.getSinglePackage= async(req,res)=>{
    try{
        const package = await TravelPackage.findOne({where:{package_id:req.params.id}});
        if(!package){
            return res.status(404).json({message:"Package not found"});
        }
        res.status(200).json(package);
    }catch(err){
       res.status(500).json({ error: err.message });
    }

}

exports.updatePackage=async(req,res)=>{
    try{
        const updated= await TravelPackage.update(req.body,{where:{package_id:req.params.id}});
        if(!updated){
            return res.status(404).json({message:"package not found"})
        }
        res.status(200).json({message:"Package updated Successfully"});
    }catch(err){
        res.status(500).json({ error: err.message });
    }
}

exports.deletePackage=async(req,res)=>{
    try{
        const deleted = await TravelPackage.destroy(req.body,{where:{package_id:req.params.id}});
         if (!deleted) {
           return res.status(404).json({ message: "Package not found" });
         }
        res.status(200).json({message:"Deleted successfully"});
    }catch(err){
        res.status(500).json({ error: err.message });
    }
}