const URL = require("../models/url");
const shortid = require("shortid");

async function handleCreateShortUrl(req, res) {
  const body = req.body;
  if (!body.url) {
    return res.status(400).json({ msg: "url is reqired" });
  }
  const shortID = shortid.generate();
  await URL.create({
    shortId: shortID,
    redirectUrl: body.url,
    visitHistory: [],
    createdBy:req.user._id,
  });
  return res.render("home",{
     id:shortID,
  })
  //return res.json({ id: shortID });
}

async function handleRedirect(req, res) {
  const shortId = req.params.id;
  const website = await URL.findOneAndUpdate({shortId},{
    $push:{
         visitHistory:{timestamps:Date.now(),}
    }
  });
   
  
  res.redirect(website.redirectUrl);
}

async function handleGetanalytics(req, res) {
  const shortId = req.params.id;
  const entry = await URL.findOneAndUpdate({shortId});
   return res.json({totalClicks:entry.visitHistory.length,
        analytics:entry.visitHistory,
    });
    
  
  
}

module.exports = { handleCreateShortUrl, handleRedirect, handleGetanalytics };
