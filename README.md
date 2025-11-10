<!-- 1. setup -->

<!-- model structore -->
2. MODEL =>{
title(string)
description (string)
image(url) (string)
price (number)
location (address)(string )
country(string)
}

<!-- schema on listing.js  -->
3.
const mongoose =  require ("mongoose");
const Schema =  mongoose.Schema;

const listingSchema  = new Schema ({
    title:String,
    description:String,
    image:String,
    price:Number,
    location:String,
    country:String,
});
const listing = mongoose.model("listing",listingSchema);
modules.export = listing;

<!-- 4.
// model listing name se bna hai isi liye new listing so that new listing data listing model me jaye 
// we are trying to store data  -->
app.get("/testlisting", async (req,res)=>{
    let  sampleListing = new Listing ({
        title:"my new villa",
        description:"by the beach",
        <!-- image me humne default set kiya hai  -->
        price:1200,
        location:"manuu",
        country:india,
        

    });
   await  sampleListing.save();
   console.log("sample was saved ");
   res.send("succesful testing");
})


<!-- 5. initilize database  -->
mk dir init 
init me data.js (sample data will be here )
dher sara data store kiya fir insert kraya 
<!-- module.exports = { data: sampleListings };(data.js)file me  -->
fr index.js ka folder kiya mongoose ka setup kiya fr sara delete krke inser kraya data.js ke file ko 
const  mongoose = require("mongoose");
const initData = require ("./data.js");
const listing = require("../models/listing.js");

// mongoose setup
const MONGO_URL=  "mongodb://127.0.0.1:27017/wanderlust";
main().then(()=>{
    console.log("connected to DB");
}).catch((err)=>{
    console.log(err);
});
async function main(){ 
    await mongoose.connect(MONGO_URL);
}
// mongoose setup close 
const initDB  = async ()=>{
   await listing.deleteMany({});
   await listing.insertMany(initData.data);
   console.log("data was initilize ");
};
initDB(); 

aur fr schema ke image me thoda changes kiye 
kiyu ki hum object bhej rhe the wha define tha string 
image: {
        filename: {
            type: String,
            default: "listingimage",
        },
        url: {
            type: String,
            default: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?...",
        }
    },

    <!-- .............. -->

    <!-- ----------------------------indext route ------------------------------- -->

    rustful Api creat
    index route 
    data show(as a link ) kraya list ke form me click krne pr request gyi us specific id pr /listing/<%=listing._id%>

  <!-- <---------------------------showm route-----------------> 
  get request /listings/:id pr aayi aur all specific data show krayenge for that particular id 
   <h3>Listing details</h3>
    <ul>
        <li><%=listing.title%></li>
        <li><%=listing.description%></li>
        <li>&#8377; <%=listing.price.toLocaleString("en-IN")%></li>
        <li><%=listing.location%></li>
        <li><%=listing.country%></li>
        
    </ul>
    kuch is trh se data dikhaya aur price  ke liye indiane standard follow krne ke liye ye 
listing.price.toLocaleString("en-IN");
funcation likha sothat comma , shi se aaye jese 2,000


<!-- new & create rout------------------------------------------ -->
/listings/new ==>form ko submite krenge to request create route pr jayegi post route hoga jispr nyi listing ko create krege 

<!-- <--------------------uodate edit & update route -------------------> 
app.put("/listings/:id", async (req,res)=>{
    let {id } = req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    <!-- yha se data get kiya  -->
    res.redirect(`/listings/${id}`);<!--  yha us particular id pr hi redirect kr liye -->
});

data ko change kiya hai kuch is trhhs   se 
<form method="POST" action="/listings/<%=listing._id%>?_method=PUT">
        <input type="text" name="listing[title]" value="<%=listing.title%>">
        <br>
        <br>
        <textarea name="listing[description]"><%=listing.description%></textarea>
        <br>
        <br>
        <input type="text" name="listing[image]" placeholder="enter enter image URL">
        <br>
        <br>
        <input name="listing[price]" value="<%=listing.price%>" type="number">
        <br>
        <br>
        <input type="text" name="listing[location]" value="<%=listing.location%>">
        <br>
        <br>
        <input type="text" name="listing[country]" value="<%=listing.country%>">
        <br>
        <br>
        <button>Edit</button>
    </form>

<!-- --------------------delete route -->

// delete route 
app.delete("/listings/:id", async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    //    console.log("deleted ");
    res.redirect("/listings");
});

<!-- aur ek button add kiya show.ejs me  --->


<!-- -----------------------------styling --------------------------- -->
<!-- ejs mate pakage  --> npm i ejs-mate
includes /parser (use)
laouts me boilerplate  bnaya (sample page hr wesa hi dekhega )

layout bnaya gya hai bplerplate.ejs me aur 
<% layout("/layouts/boilerplate.ejs")%>
ye line pest krni hr us file me jisme tm chahte ho ki wo particular code dikhe (common code )
app.js me 
<!-- app.use(express.static(path.join(__dirname, "/public"))); -->
bolierplate ko link kiya css se aur kam aasan 

index.js me se cut kiya hu {
     <ul>
                    <% for ( let listing of allListings){ %>
                        <li><a href="/listings/<%=listing._id%>">
                                <%=listing.title%>
                            </a>
                        </li>

                        <%}%>
                </ul>

}

css edite kiya yha se new(new.ejs) route ko aur edite (edit.ejs)route ko edit kiya 