
const logger = (req,res,next)=>{
     let status = true
     console.log(req.method, req.url);
     
     if(!status){
         return res.json({'message':'Authentication failed'})
     }

     next()
}


const validateAccount = (req, res, next) => {
  const { customerName, balance } = req.body;

  if (!customerName || balance === undefined) {
    return res.status(400).json({
      message: "Customer name and balance are required"
    });
  }

  if (typeof balance !== "number" || balance < 0) {
    return res.status(400).json({
      message: "Balance must be a valid non-negative number"
    });
  }

  next();
};

module.exports = {logger,validateAccount}