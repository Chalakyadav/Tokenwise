require("dotenv").config();
const mongoose = require("mongoose");
const Result=require("./models/Result")
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((error) => console.error("MongoDB connection failed:", error.message));
const {analyzeWorkloads}=require("./costEngine")
const express=require("express");
const cors=require("cors");

const app=express()
app.use(cors({origin:true,
  method:["GET","POST"],
  credentials:true
}));
app.use(express.json())
app.post("/api/analyze",(req,res)=>{
    try{
        const workload=req.body.workloads;
        console.log("req",req.body)
        const analyse=analyzeWorkloads(workload);
        res.json({
            success:true,
            ...analyse
        });
        
    }
    catch(error){
        res.status(400).json({
            message:error.message
        })
    
    }
})
app.post("/api/extract", async (req, res) => {
  console.log("Extract route called");

  try {
    const { description } = req.body;

    if (!description || !description.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a description"
      });
    }

    const { GoogleGenAI } = await import("@google/genai");

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: `Extract workload details from this description:
      ${description}

      Return JSON only with these fields:
      requests, inputTokens, outputTokens, taskType.

      Use numbers for the first three fields.
      Use a string for taskType.`,
      config: {
        responseMimeType: "application/json"
      }
    });

    const extracted = JSON.parse(response.text);

    console.log("Extraction successful");

    return res.json({
      success: true,
      extracted
    });

  } catch (error) {
    console.error("Extraction error:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

app.get("/",(req,res)=>{
    res.json({
        message:"running"
    })
})

const PriceAlert = require("./models/pricingAlert");

app.post("/api/price-alerts", async (req, res) => {
  try {
    const { name, email, company } = req.body;

    if (!name?.trim() || !email?.trim() || !company?.trim()) {

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
       });
    }
    }

    const newAlert = await PriceAlert.create({
      name,
      email,
      company
    });

    res.status(201).json({
      success: true,
      message: "Price alert registered successfully!",
      id: newAlert._id
    });

  } catch (error) {
  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "This email is already registered."
    });
  }

  console.error("Price alert error:", error.message);

  res.status(500).json({
    success: false,
    message: "Could not register price alert."
  });
}
});

app.post("/api/results", async (req, res) => {
  try {
    const { workloads, analysis } = req.body;

    if (!Array.isArray(workloads) || !analysis) {
      return res.status(400).json({
        success: false,
        message: "Invalid result data."
      });
    }

    const savedResult = await Result.create({
      workloads,
      analysis
    });

    res.status(201).json({
      success: true,
      shareId: savedResult._id
    });

  } catch (error) {
    console.error("Save result error:", error.message);
    res.status(500).json({
      success: false,
      message: "Could not save result."
    });
  }
});

app.get("/api/results/:id", async (req, res) => {
  try {
    const result = await Result.findById(req.params.id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Result not found."
      });
    }

    res.json({
      success: true,
      result
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid result ID."
    });
  }
});
const PORT=process.env.PORT || 5000

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
})





