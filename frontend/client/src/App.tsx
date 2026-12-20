import  "./App.css"
import { useEffect, useState } from "react";
interface Workload{
  id:number;
  provider:string;
  model:string;
  requests:number;
  inputTokens:number;
  outputTokens:number;
  taskType:string;
  quality:string;
  cacheshare:number;
  batchShare:number;
}
interface Alternative{
  model:string;
  cost:number;
  savings:number;
}
interface WorkloadResult{
  id:number;
  currentModel:string;
  currentCost:number;
  optimizedCost:number;
  savings:number;
  alternatives:Alternative[];
}
interface AnalysisResult{
  success:boolean;
  currentMonthlyCost:number;
  optimizedMonthlyCost:number;
  monthlySavings:number;
  annualSavings:number;
  results:WorkloadResult[];
  cachingSavings:number;
  batchSavings:number;
}
function App(){
  const handlePriceAlert = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);

  const name = formData.get("name");
  const email = formData.get("email");
  const company = formData.get("company");

  try {
    const response = await fetch("https://tokenwise-6ed2.onrender.com/api/price-alerts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, company }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Submission failed");
    }

    alert("Price alert registered successfully!");
    e.currentTarget.reset();

  } catch (error) {
    console.error(error);
    alert("Could not register. Please try again.");
  }
};
  const[showResult,setShowResult]=useState(false)
  const[shareUrl,setShareUrl]=useState("")
  const[WorkloadDescription,setWorkloadDescription]=useState("")
  const[isExtracting,SetisExtracting]=useState(false);
  const[analysisResult,setAnalysisResult]=useState<AnalysisResult|null>(null);
  const[Workloads,setworkload]=useState<Workload[]>(()=>{
    const saved=localStorage.getItem("workloads");
    if(saved){
      try{
        return JSON.parse(saved)
      }
      catch{
        console.error("couldnot load")
      }
    }
    return[{
      id:1,
      provider:"",
      model:"",
      requests:0,
      inputTokens:0,
      outputTokens:0,
      taskType:"",
      quality:"Good enough",
      cacheshare:0,
      batchShare:0,
    },];
  });
  useEffect(()=>{localStorage.setItem("workloads",JSON.stringify(Workloads))},[Workloads])
  
  const UpdateWorkload = (
  id: number,
  field: keyof Workload,
  value: string | number
) => {
  setShowResult(false)
  setworkload((previous) =>
    previous.map((workload) =>
      workload.id === id
        ? { ...workload, [field]: value }
        : workload
    )
  );
};

const extraWorkload=async()=>{
  if(!WorkloadDescription.trim()){
    alert("please enter description")
    return;
  }
  try{
    SetisExtracting(true);
    const response =await fetch("https://tokenwise-6ed2.onrender.com/api/extract",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        description:WorkloadDescription,
      }),
    });
    const data=await response.json();
    if(!response.ok||!data.success){
      throw new Error(data.message||"Extraction Failed")
    }
    const extracted=data.extracted;
    setworkload((previous)=>previous.map((item,index)=>
      index===0?{
        ...item,
        requests:extracted.requests??item.requests,
        inputTokens:extracted.inputTokens??item.inputTokens,
        outputTokens:extracted.outputTokens??item.outputTokens,
        taskType:extracted.taskType||item.taskType,
      }:item
  ))
  alert("Workload success")
  }
  catch(error){
    console.error(error);
    alert("could not extract workload")
  }
  finally{
    SetisExtracting(false);
  }
}

useEffect(() => {
  const loadSharedResult = async () => {
    const params = new URLSearchParams(window.location.search);
    const shareId = params.get("share");

    if (!shareId) return;

    try {
      const response = await fetch(
        `https://tokenwise-6ed2.onrender.com/api/results/${shareId}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Shared result not found");
      }

      setAnalysisResult(data.result.analysis);
      setShareUrl(window.location.href);
      setShowResult(true);

    } catch (error) {
      console.error(error);
      alert("Unable to load shared result.");
    }
  };

  loadSharedResult();
}, []);

  
  const addWorkload=()=>{
    setShowResult(false)
    setworkload((previous)=>[...previous,{
      id:Date.now(),
      provider:"",
      model:"",
      requests:0,
      inputTokens:0,
      outputTokens:0,
      taskType:"",
      quality:"Good enough",
      cacheshare:0,
      batchShare:0,
      }])
  }
  const removeWorkload=(id:number)=>{
    if(Workloads.length===1){
      alert("Atleast one workload is required");
      return;
    }
    setShowResult(false)
    setworkload((previous)=>previous.filter((w)=>w.id!==id));
  }
  const handleAnalyse = async () => {
  const isValid = Workloads.every((workload) =>
    workload.provider &&
    workload.model &&
    workload.requests > 0 &&
    workload.taskType &&
    workload.inputTokens >= 0 &&
    workload.outputTokens >= 0 &&
    workload.cacheshare >= 0 &&
    workload.cacheshare <= 100 &&
    workload.batchShare >= 0 &&
    workload.batchShare <= 100
  );

  if (!isValid) {
    alert("Please complete all workload fields correctly");
    return;
  }

  try {
    const response = await fetch("https://tokenwise-6ed2.onrender.com/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        workloads: Workloads
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Analysis failed");
    }

    setAnalysisResult(data);

    // Save analysis in MongoDB
    const saveResponse = await fetch("https://tokenwise-6ed2.onrender.com/api/results", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        workloads: Workloads,
        analysis: data
      })
    });

    const savedData = await saveResponse.json();

    if (!saveResponse.ok) {
      throw new Error(savedData.message || "Could not save analysis");
    }

    // Generate shareable URL
    const url = `${window.location.origin}/?share=${savedData.shareId}`;

    setShareUrl(url);
    setShowResult(true);

  } catch (error) {
    console.error(error);
    alert("Unable to complete analysis. Please try again.");
  }
};

  const model: Record<string, string[]> = {
  OpenAI: ["GPT-5.5", "GPT-5.4", "GPT-5.4 mini"],

  Anthropic: [
    "Claude Opus 5.5",
    "Claude Sonnet 5.5",
    "Claude Haiku 5.5"
  ],

  "Google Gemini": [
    "Gemini 4 Argon",
    "Gemini 3.8 Flash",
    "Gemini 3.5 Flash-Lite"
  ],

  Mistral: [
    "Mistral Large 4",
    "Mistral Small 4",
    "Ministral 3"
  ],

  DeepSeek: [
    "DeepSeek V4 Pro",
    "DeepSeek V4 Flash",
    "DeepSeek V4.1 Flash"
  ],

  Groq: [
    "GPT-OSS 20B",
    "GPT-OSS 120B",
    "Qwen 3.8 27B"
  ]
};
const totalInputtoken=Workloads.reduce((total,w)=>
  total+(w.requests*w.inputTokens),0
)

const totalOutputtoken=Workloads.reduce((total,w)=>
  total+(w.requests*w.outputTokens),0)

const modelPricing: Record<string, { input: number; output: number }> = {
  // OpenAI — USD per 1M tokens
  "GPT-5.5": { input: 5, output: 30 },
  "GPT-5.4": { input: 2.5, output: 15 },
  "GPT-5.4 mini": { input: 0.75, output: 4.5 },

  // Anthropic
  "Claude Opus 5.5": { input: 4, output: 20 },
  "Claude Sonnet 5.5": { input: 2, output: 10 },
  "Claude Haiku 5.5": { input: 0.1, output: 0.5 },

  // Google Gemini
  "Gemini 4 Argon": { input: 4, output: 20 },
  "Gemini 3.8 Flash": { input: 0.75, output: 3.75 },
  "Gemini 3.5 Flash-Lite": { input: 0.3, output: 2.5 },

  // Mistral
  "Mistral Large 4": { input: 0.7, output: 2.1 },
  "Mistral Small 4": { input: 0.15, output: 0.6 },
  "Ministral 3": { input: 0.1, output: 0.1 },

  // DeepSeek — peak-hour rates
  "DeepSeek V4 Pro": { input: 1.32, output: 3.96 },
  "DeepSeek V4 Flash": { input: 0.3, output: 1.2 },
  "DeepSeek V4.1 Flash": { input: 0.3, output: 1.2 },
  // Groq
  "GPT-OSS 20B": { input: 0.17, output: 0.36 },
  "GPT-OSS 120B": { input: 0.33, output: 0.71 },
  "Qwen 3.8 27B": { input: 0.80, output: 4.00 },
};


const currentMontlyCost=analysisResult?.currentMonthlyCost??null;
const WorkloadCosts=Workloads.map((w)=>{
  const pricing=modelPricing[w.model];
  if(!pricing) return null;
  const inputCost=(w.requests*w.inputTokens/1000000)*pricing.input;
  const outputCost=(w.requests*w.outputTokens/1000000)*pricing.output;
  return{
    id:w.id,
    model:w.model,
    inputCost,
    outputCost,
    total:inputCost+outputCost

  };
  
})
const recommendations = analysisResult?.results??[];
const cachingSavings = analysisResult?.cachingSavings??0;
const batchSavings = analysisResult?.batchSavings??0;
const optimizedMonthlyCost =analysisResult?.optimizedMonthlyCost??0;

  const monthlySavings =analysisResult?.monthlySavings ??0;

  const annualSavings = analysisResult?.annualSavings?? monthlySavings*12;
  const savingsMessage=monthlySavings>1000?"Great opporunity!Your company could save significantly.Contact us tp explore optimized AI infrastructure":monthlySavings<50?"Your AI workload is already relatively efficient.Sign up to recieve alerts when price drops":"Good davings opportunuty!Your workload can benefit from model optimization";
  const modelSavings=Math.max(0,monthlySavings-cachingSavings-batchSavings)
  const maxLeverSavings=Math.max(
    modelSavings,
    cachingSavings,
    batchSavings,
    1
  )
  return (
    <div>
      <header>
        <h1>TokenWise</h1>
        <p>Smarter models lower costs</p>
      </header>
      <main>
        {!showResult&&(
        <section className="natural-input">
  <h2>Describe Your AI Workload</h2>

  <p>
    Describe your AI usage in simple English.
    TokenWise will help convert it into workload details.
  </p>

  <textarea
    placeholder="Example: We handle 10,000 customer support requests monthly, with 500 input tokens and 200 output tokens per request."
    rows={3}
    value={WorkloadDescription}
    onChange={(e)=>{
      setWorkloadDescription(e.target.value)
    }}
  />

  <button type="button" onClick={extraWorkload} disabled={isExtracting}>
    {isExtracting?"Extracting...":"Extract Workload Detail"}
  </button>
</section>
        )}
      {!showResult&&(
        <>
      
        <section className="mat">
          <h2>Optimise Your AI Spending</h2>
          <p>Compare LLM costs,discover cheaper alternative,and find opportunities to save money</p>
          <button onClick={handleAnalyse}
          >Analyse My Workload</button>
        </section>
        <section>
          <h2>How much are you spending on AI?</h2>
          {Workloads.map((workload)=>(
            <div className="workload-card"
            key={workload.id}>
              <h3>Workload {Workloads.indexOf(workload)+1}</h3>
              <button type="button" onClick={()=>removeWorkload(workload.id)}>Remove Workload</button>
          
          <div>
            <label >Provider</label>
            <select value={workload.provider}
            onChange={(e)=>{
              UpdateWorkload(workload.id,"provider",e.target.value);
              UpdateWorkload(workload.id,"model","")
            }}>
              <option value="">Select Provider</option>
              <option value="OpenAI">OpenAI</option>
              <option value="Anthropic" >Anthropic</option>
              <option value="Google Gemini">Google Gemini</option>
              <option value="Mistral" >Mistral</option>
              <option value="DeepSeek">DeepSeek</option>
              <option value="Groq" >Groq</option>
            </select>
          </div>
          <div>
            <label >Monthly Requests</label>
            <input type="number" required min="1"
            value={workload.requests}
            onChange={(e)=>UpdateWorkload(workload.id,"requests",Number(e.target.value))}
             placeholder="e.g. 10000" />
          </div>
          <div>
            <label >Average Input Tokens</label>
            <input type="number" value={workload.inputTokens} required min="1"
            onChange={(e)=>UpdateWorkload(workload.id,"inputTokens",Number(e.target.value))}
             placeholder="e.g. 1000" />
          </div>
          <div>
            <label >Average OutputTokens</label>
            <input type="number" value={workload.outputTokens} required min="1"
            onChange={(e)=>{
              UpdateWorkload(workload.id,"outputTokens",Number(e.target.value))
            }}
            placeholder="e.g. 500" />
          </div>
          <div>
            <label >Model</label>
            <select value={workload.model} 
            onChange={(e)=>UpdateWorkload(workload.id,"model",e.target.value)}
            disabled={!workload.provider}>
              {
                workload.provider&& model[workload.provider]?.map((Model)=>(
                  <option value={Model}>{Model}</option>
                ))
              }
             

              
            </select>
          </div>
          <div>
  <label>Task Type</label>
  <select value={workload.taskType}
    onChange={(e)=>UpdateWorkload(workload.id,"taskType",e.target.value)}>
    <option value=""
    >Select Task</option>
    <option value="Chat">Chat</option>
    <option value="Classification">Classification / Extraction</option>
    <option value="Summarization">Summarization</option>
    <option value="Code Generation">Code Generation</option>
    <option value="RAG / Q&A">RAG / Q&A</option>
    <option value="Agentic / Multi-step">Agentic / Multi-step</option>
  </select>
</div>

<div>
  <label>Quality Requirement</label>
  <select value={workload.quality}
    onChange={(e)=>UpdateWorkload(workload.id,"quality",e.target.value)
    }>
    <option value=""
    >Select Quality</option>
    <option value="Must stay frontier">Must stay frontier</option>
    <option value="Good enough">Good enough</option>
    <option value="Cheapest that works">Cheapest that works</option>
  </select>
</div>

<div>
  <label>Repeated Input Prefix Share (%)</label>
  <input type="number" min="0" max="100" required
  value={workload.cacheshare}
  onChange={(e)=>UpdateWorkload(workload.id,"cacheshare",Number(e.target.value))}
  placeholder="e.g. 30" />
</div>

<div>
  <label>Requests That Can Wait Up to 24 Hours (%)</label>
  <input type="number" min="0" max="100" required
  value={workload.batchShare}
  onChange={(e)=>UpdateWorkload(workload.id,"batchShare",Number(e.target.value))}
  placeholder="e.g. 20" />
</div>
</div>
        ))}
        </section>
        
        <button onClick={addWorkload}>+ Add Another Workload</button>
        </>
        )}
        {showResult &&(
          <section className="results-section">
            <h2>Your AI Cost Analysis</h2>
            <div
            className="summary-grid"
            style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "20px",
            width: "100%"
            }}
            >
              <div className="usage-card">
                <h3>Total Input Tokens</h3>
                <p>{totalInputtoken.toLocaleString()}</p>
              </div>

              <div className="usage-card">
                <h3>Total Output Tokens</h3>
                <p>{totalOutputtoken.toLocaleString()}</p>
              </div>

              <div className="usage-card">
                <h3>Estimated Monthly AI Spending</h3>
                <p>
                {currentMontlyCost !== null
                ? `$${currentMontlyCost.toFixed(2)}`
                 : "Pricing unavailable"}
                </p>
              </div>
              </div>
                <div className="summary-grid">
  <div className="usage-card">
    <h3>Optimized Monthly Spending</h3>
    <p>${optimizedMonthlyCost.toFixed(2)}</p>
  </div>

  <div className="usage-card">
    <h3>Estimated Monthly Savings</h3>
    <p>${monthlySavings.toFixed(2)}</p>
  </div>

  <div className="usage-card">
    <h3>Estimated Annual Savings</h3>
    <p>${annualSavings.toFixed(2)}</p>
  </div>
</div>
               <div className="usage-card">
                <h3>Estimated Savings from Caching</h3>
                <p>${cachingSavings.toFixed(2)}</p>
              </div>
              <div className="saving-insight">
                <p>{savingsMessage}</p>
              </div>
              <section className="savings-chart">
  <h2>Savings by Optimization Lever</h2>

  <div>
    <p>Model Switching: ${modelSavings.toFixed(2)}</p>
    <div className="bar">
      <div style={{ width: `${(modelSavings / maxLeverSavings) * 100}%` }} />
    </div>
  </div>

  <div>
    <p>Caching: ${cachingSavings.toFixed(2)}</p>
    <div className="bar">
      <div style={{ width: `${(cachingSavings / maxLeverSavings) * 100}%` }} />
    </div>
  </div>

  <div>
    <p>Batch Processing: ${batchSavings.toFixed(2)}</p>
    <div className="bar">
      <div style={{ width: `${(batchSavings / maxLeverSavings) * 100}%` }} />
    </div>
  </div>
</section>
{shareUrl && (
  <div className="share-result">
    <h3>Share Your Results</h3>
    <input
      type="text"
      value={shareUrl}
      readOnly
    />
    <button
      onClick={() => navigator.clipboard.writeText(shareUrl)}
    >
      Copy Share Link
    </button>
  </div>
)}
                <h3>Workload Cost Breakdown</h3>
                {WorkloadCosts.map((item,index)=>(
                item&&(
                <div className="workload-result-card " key={item.id}>
                  <h4>Workload{index+1}

                  </h4>
                  <p>Model:{item.model}</p>
                  <p>Input Cost:${item.inputCost.toFixed(2)}</p>
                  <p>Output Cost:${item.outputCost.toFixed(2)}</p>
                  <strong>Total:${item.total.toFixed(2)}</strong>
                </div>
              )
            ))}
            <h3>Recommended Cheaper Models</h3>

            {recommendations.map((item, index) => (
            item && (
            <div className="workload-result-card" key={item.id}>
            <h4>Workload {index + 1}</h4>

            <p>Current Model: {item.currentModel}</p>
            <p>Current Monthly Cost: ${item.currentCost.toFixed(2)}</p>

            {item.alternatives.length > 0 ? (
              item.alternatives.map((alternative) => (
                <div key={alternative.model}>
                  <p>Recommended Model: {alternative.model}</p>
                  <p>Estimated Cost: ${alternative.cost.toFixed(2)}</p>
                  <p>
                  Monthly Savings: ${alternative.savings.toFixed(2)}
                </p>
          </div>
          ))
          ) : (
            <p>No cheaper alternative found for this quality requirement.</p>
          )}
        </div>
  )
   ))}
          </section>
        )}
        {!showResult&&(
         <section className="lead-capture">
          <form onSubmit={handlePriceAlert}>
        <h2>{monthlySavings>1000?"Unlock Bigger AI Cost Savings":monthlySavings<50?"Get AI Model Price Alerts":"Want to Reduce Your AI Costs?"}</h2>
        <p>Connect with our team to explore further savings.</p>
        <input type="text" placeholder="Your name" name="name" />
        <input type="email" placeholder="Work mail" name="email" />
        <input type="text" placeholder="Company " name="company"/>
        <button type="submit">{monthlySavings<50?"Sign Up for Price Alerts":"Contact Our Team "}</button>
        </form>
      </section>
        )}
      </main>
     
    </div>
    


  )
}
export default App;
