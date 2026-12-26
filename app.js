const $ = (id) => document.getElementById(id);
const taskEl=$("task"), contextEl=$("context"), categoryEl=$("category"), levelEl=$("level");
const catalog={
 coding:{name:"A strong reasoning-focused coding model",why:"Your task involves code, debugging or system design. Prefer a model with strong code-generation, tool-use and multi-step reasoning performance.",alternatives:"Try a current coding-specialized model from Anthropic, OpenAI or Google and compare it on your exact repository/task.",note:"Examples of model families change frequently. Check current model cards, context limits and pricing before selecting."},
 writing:{name:"A strong general-purpose language model",why:"Writing benefits from instruction following, tone control and iterative editing. A leading general-purpose model is a sensible first choice.",alternatives:"Compare current models from OpenAI, Anthropic and Google for tone, factual accuracy and editing quality.",note:"Choose based on the writing style and output quality you actually prefer."},
 research:{name:"A model with strong reasoning and web-research tools",why:"Research needs careful synthesis, source checking and uncertainty handling. Use a model with reliable browsing or research capabilities when current facts matter.",alternatives:"Try a research-enabled model from OpenAI, Google or Perplexity; verify important claims against primary sources.",note:"A language model's answer is not itself a source. Require links and verify important claims."},
 study:{name:"A tutor-oriented general-purpose model",why:"A conversational model that can explain step by step, adapt to your level and generate practice questions fits learning tasks.",alternatives:"Try current general-purpose models from OpenAI, Google and Anthropic; compare explanation clarity.",note:"Ask it to quiz you and check your understanding rather than only giving final answers."},
 image:{name:"A dedicated text-to-image model",why:"Image creation is best handled by a model specifically designed for image generation, rather than a text-only chatbot.",alternatives:"Compare current image-generation tools such as OpenAI image generation, Google image models and Adobe Firefly.",note:"Check commercial-use terms, content rules and generation limits."},
 business:{name:"A strong general-purpose model with analysis",why:"Business tasks often need structured planning, audience awareness and clear deliverables. A capable general-purpose model is a good starting point.",alternatives:"Compare current models from OpenAI, Anthropic and Google; test them against the same brief.",note:"For market sizing or current competitor data, use browsing and cite verifiable sources."},
 data:{name:"A model with data-analysis and code execution",why:"Data work benefits from spreadsheet understanding, Python execution, charting and the ability to explain assumptions.",alternatives:"Try a current data-analysis-enabled assistant from OpenAI, Google or Anthropic.",note:"Validate calculations against the source data before relying on the result."}
};
function detectCategory(text){
 const t=text.toLowerCase();
 if(/image|logo|illustrat|poster|picture|photo|artwork|visual/.test(t))return "image";
 if(/python|javascript|website|app|code|program|debug|software|api|database|html|css/.test(t))return "coding";
 if(/excel|spreadsheet|csv|dataset|data analysis|sql|chart|statistics/.test(t))return "data";
 if(/research|compare|latest|current|market|competitor|sources|report/.test(t))return "research";
 if(/study|learn|explain|teach|exam|notes|quiz|homework/.test(t))return "study";
 if(/business|marketing|brand|sales|customer|startup|strategy/.test(t))return "business";
 return "writing";
}
function generate(){
 const task=taskEl.value.trim();
 if(task.length<8){taskEl.focus();$("status").textContent="Add more detail";return;}
 const cat=categoryEl.value==="auto"?detectCategory(task):categoryEl.value;
 const detail=levelEl.value==="detailed"?"Give a thorough, step-by-step response. Explain important decisions and include useful examples.":levelEl.value==="concise"?"Be concise. Prioritize the most important information and avoid unnecessary explanation.":"Give a clear, practical response with enough detail to act on.";
 const context=contextEl.value.trim();
 const prompt=`ROLE\nAct as an experienced ${cat==="coding"?"software engineer":cat==="study"?"patient teacher":cat==="research"?"research analyst":cat==="image"?"visual creative director":cat==="data"?"data analyst":cat==="business"?"business strategist":"professional communication specialist"}.\n\nOBJECTIVE\n${task}\n\nCONTEXT\n${context||"No additional context supplied. If a missing detail materially affects the result, ask concise clarification questions or state reasonable assumptions."}\n\nINSTRUCTIONS\n- Understand the objective before producing the answer.\n- Break complex work into logical steps.\n- Do not invent facts, sources, results or capabilities.\n- State assumptions, limitations and uncertainties clearly.\n- Follow the user's constraints and keep the solution practical.\n- ${detail}\n\nOUTPUT FORMAT\n1. Briefly restate the intended outcome.\n2. Provide the requested result in a well-organized format.\n3. Include implementation steps or examples where relevant.\n4. End with a short verification checklist or next action.\n\nQUALITY CHECK\nBefore finalizing, check that the response directly satisfies the objective, is internally consistent, and respects every stated constraint.`;
 $("promptText").textContent=prompt;
 const rec=catalog[cat];
 $("modelName").textContent=rec.name;
 $("modelReason").textContent=rec.why;
 $("alternatives").textContent=rec.alternatives;
 $("modelNote").textContent=rec.note;
 $("empty").hidden=true;$("output").hidden=false;$("status").textContent="Prompt generated";
 $("output").scrollIntoView({behavior:"smooth",block:"nearest"});
}
$("generate").addEventListener("click",generate);
$("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("promptText").textContent);$("copy").textContent="Copied!";setTimeout(()=>$("copy").textContent="Copy prompt",1600)}catch(e){$("copy").textContent="Select and copy"}});
$("year").textContent=new Date().getFullYear();
let installEvent;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e;$("installBtn").hidden=false});
$("installBtn").addEventListener("click",async()=>{if(!installEvent)return;installEvent.prompt();await installEvent.userChoice;installEvent=null;$("installBtn").hidden=true});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
