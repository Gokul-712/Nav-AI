// ===================================================
//  Nav AI — data.js
//  Single source of truth for all AI tools
//  Used by: directory page + chat recommendations
// ===================================================

const AI_TOOLS = [

  // ── Chat & General AI ──────────────────────────
  { rank:1, name:"ChatGPT",       company:"OpenAI",     category:"chat",           domain:"chatgpt.com",          url:"https://chatgpt.com", page:"chatgpt.html",                logo:"https://www.google.com/s2/favicons?domain=chatgpt.com&sz=64" },
  { rank:2, name:"Claude",        company:"Anthropic",  category:"chat",           domain:"claude.ai",            url:"https://claude.ai", page:null,                  logo:"https://www.google.com/s2/favicons?domain=claude.ai&sz=64" },
  { rank:3, name:"Gemini",        company:"Google",     category:"chat",           domain:"gemini.google.com",    url:"https://gemini.google.com", page:null,          logo:"https://www.google.com/s2/favicons?domain=gemini.google.com&sz=64" },
  { rank:4, name:"Perplexity",    company:"Perplexity", category:"chat",           domain:"perplexity.ai",        url:"https://perplexity.ai", page:null,              logo:"https://www.google.com/s2/favicons?domain=perplexity.ai&sz=64" },

  // ── Coding & Developer Tools ───────────────────
  { rank:1, name:"Cursor",        company:"Cursor",     category:"coding",         domain:"cursor.com",           url:"https://cursor.com", page:null,                 logo:"https://www.google.com/s2/favicons?domain=cursor.com&sz=64" },
  { rank:2, name:"Claude",        company:"Anthropic",  category:"coding",         domain:"claude.ai",            url:"https://claude.ai", page:null,                  logo:"https://www.google.com/s2/favicons?domain=claude.ai&sz=64" },
  { rank:3, name:"Codex",         company:"OpenAI",     category:"coding",         domain:"openai.com",           url:"https://openai.com/codex", page:null,           logo:"https://www.google.com/s2/favicons?domain=openai.com&sz=64" },
  { rank:4, name:"GitHub Copilot",company:"GitHub",     category:"coding",         domain:"github.com",           url:"https://github.com/features/copilot", page:null,logo:"https://www.google.com/s2/favicons?domain=github.com&sz=64" },

  // ── Image Generation ───────────────────────────
  { rank:1, name:"GPT Image",     company:"OpenAI",     category:"image",          domain:"chatgpt.com",          url:"https://chatgpt.com", page:null,                logo:"https://www.google.com/s2/favicons?domain=chatgpt.com&sz=64" },
  { rank:2, name:"Gemini",        company:"Google",     category:"image",          domain:"gemini.google.com",    url:"https://gemini.google.com", page:null,          logo:"https://www.google.com/s2/favicons?domain=gemini.google.com&sz=64" },
  { rank:3, name:"Midjourney",    company:"Midjourney", category:"image",          domain:"midjourney.com",       url:"https://midjourney.com", page:null,             logo:"https://www.google.com/s2/favicons?domain=midjourney.com&sz=64" },
  { rank:4, name:"Adobe Firefly", company:"Adobe",      category:"image",          domain:"firefly.adobe.com",    url:"https://firefly.adobe.com", page:null,          logo:"https://www.google.com/s2/favicons?domain=adobe.com&sz=64" },

  // ── Video Generation ───────────────────────────
  { rank:1, name:"Runway",        company:"Runway",     category:"video-gen",      domain:"runwayml.com",         url:"https://runwayml.com", page:null,               logo:"https://www.google.com/s2/favicons?domain=runwayml.com&sz=64" },
  { rank:2, name:"Google Veo 3",  company:"Google",     category:"video-gen",      domain:"deepmind.google",      url:"https://deepmind.google/veo", page:null,        logo:"https://www.google.com/s2/favicons?domain=deepmind.google&sz=64" },
  { rank:3, name:"Kling AI",      company:"Kling",      category:"video-gen",      domain:"klingai.com",          url:"https://klingai.com", page:null,                logo:"https://www.google.com/s2/favicons?domain=klingai.com&sz=64" },
  { rank:4, name:"OpenAI Sora",   company:"OpenAI",     category:"video-gen",      domain:"openai.com",           url:"https://openai.com/sora", page:null,            logo:"https://www.google.com/s2/favicons?domain=openai.com&sz=64" },

  // ── Music & Audio Generation ───────────────────
  { rank:1, name:"Suno",          company:"Suno",       category:"music",          domain:"suno.com",             url:"https://suno.com", page:null,                   logo:"https://www.google.com/s2/favicons?domain=suno.com&sz=64" },
  { rank:2, name:"ElevenLabs",    company:"ElevenLabs", category:"music",          domain:"elevenlabs.io",        url:"https://elevenlabs.io", page:null,              logo:"https://www.google.com/s2/favicons?domain=elevenlabs.io&sz=64" },
  { rank:3, name:"Udio",          company:"Udio",       category:"music",          domain:"udio.com",             url:"https://udio.com", page:null,                   logo:"https://www.google.com/s2/favicons?domain=udio.com&sz=64" },
  { rank:4, name:"Soundraw",      company:"Soundraw",   category:"music",          domain:"soundraw.io",          url:"https://soundraw.io", page:null,                logo:"https://www.google.com/s2/favicons?domain=soundraw.io&sz=64" },

  // ── Writing & Copywriting ──────────────────────
  { rank:1, name:"Jasper",        company:"Jasper",     category:"writing",        domain:"jasper.ai",            url:"https://jasper.ai", page:null,                  logo:"https://www.google.com/s2/favicons?domain=jasper.ai&sz=64" },
  { rank:2, name:"Copy.ai",       company:"Copy.ai",    category:"writing",        domain:"copy.ai",              url:"https://copy.ai", page:null,                    logo:"https://www.google.com/s2/favicons?domain=copy.ai&sz=64" },
  { rank:3, name:"Writesonic",    company:"Writesonic", category:"writing",        domain:"writesonic.com",       url:"https://writesonic.com", page:null,             logo:"https://www.google.com/s2/favicons?domain=writesonic.com&sz=64" },
  { rank:4, name:"Claude",        company:"Anthropic",  category:"writing",        domain:"claude.ai",            url:"https://claude.ai", page:null,                  logo:"https://www.google.com/s2/favicons?domain=claude.ai&sz=64" },

  // ── Research & Knowledge ───────────────────────
  { rank:1, name:"Perplexity",    company:"Perplexity", category:"research",       domain:"perplexity.ai",        url:"https://perplexity.ai", page:null,              logo:"https://www.google.com/s2/favicons?domain=perplexity.ai&sz=64" },
  { rank:2, name:"NotebookLM",    company:"Google",     category:"research",       domain:"notebooklm.google.com",url:"https://notebooklm.google.com", page:null,      logo:"https://www.google.com/s2/favicons?domain=notebooklm.google.com&sz=64" },
  { rank:3, name:"Elicit",        company:"Elicit",     category:"research",       domain:"elicit.com",           url:"https://elicit.com", page:null,                 logo:"https://www.google.com/s2/favicons?domain=elicit.com&sz=64" },
  { rank:4, name:"Consensus",     company:"Consensus",  category:"research",       domain:"consensus.app",        url:"https://consensus.app", page:null,              logo:"https://www.google.com/s2/favicons?domain=consensus.app&sz=64" },

  // ── Search & Discovery ─────────────────────────
  { rank:1, name:"Perplexity",    company:"Perplexity", category:"search",         domain:"perplexity.ai",        url:"https://perplexity.ai", page:null,              logo:"https://www.google.com/s2/favicons?domain=perplexity.ai&sz=64" },
  { rank:2, name:"Google AI Mode",company:"Google",     category:"search",         domain:"google.com",           url:"https://google.com", page:null,                 logo:"https://www.google.com/s2/favicons?domain=google.com&sz=64" },
  { rank:3, name:"ChatGPT Search",company:"OpenAI",     category:"search",         domain:"chatgpt.com",          url:"https://chatgpt.com", page:null,                logo:"https://www.google.com/s2/favicons?domain=chatgpt.com&sz=64" },
  { rank:4, name:"Brave Leo",     company:"Brave",      category:"search",         domain:"brave.com",            url:"https://brave.com", page:null,                  logo:"https://www.google.com/s2/favicons?domain=brave.com&sz=64" },

  // ── Productivity & Workflow ────────────────────
  { rank:1, name:"Zapier",        company:"Zapier",     category:"productivity",   domain:"zapier.com",           url:"https://zapier.com", page:null,                 logo:"https://www.google.com/s2/favicons?domain=zapier.com&sz=64" },
  { rank:2, name:"Notion",        company:"Notion",     category:"productivity",   domain:"notion.so",            url:"https://notion.so", page:null,                  logo:"https://www.google.com/s2/favicons?domain=notion.so&sz=64" },
  { rank:3, name:"ClickUp",       company:"ClickUp",    category:"productivity",   domain:"clickup.com",          url:"https://clickup.com", page:null,                logo:"https://www.google.com/s2/favicons?domain=clickup.com&sz=64" },
  { rank:4, name:"Motion",        company:"Motion",     category:"productivity",   domain:"usemotion.com",        url:"https://usemotion.com", page:null,              logo:"https://www.google.com/s2/favicons?domain=usemotion.com&sz=64" },

  // ── Design & UI Tools ─────────────────────────
  { rank:1, name:"Figma",         company:"Figma",      category:"design",         domain:"figma.com",            url:"https://figma.com", page:null,                  logo:"https://www.google.com/s2/favicons?domain=figma.com&sz=64" },
  { rank:2, name:"Canva",         company:"Canva",      category:"design",         domain:"canva.com",            url:"https://canva.com", page:null,                  logo:"https://www.google.com/s2/favicons?domain=canva.com&sz=64" },
  { rank:3, name:"Uizard",        company:"Uizard",     category:"design",         domain:"uizard.io",            url:"https://uizard.io", page:null,                  logo:"https://www.google.com/s2/favicons?domain=uizard.io&sz=64" },
  { rank:4, name:"v0 by Vercel",  company:"Vercel",     category:"design",         domain:"v0.dev",               url:"https://v0.dev", page:null,                     logo:"https://www.google.com/s2/favicons?domain=v0.dev&sz=64" },

  // ── Creative Tools ─────────────────────────────
  { rank:1, name:"Canva",         company:"Canva",      category:"creative",       domain:"canva.com",            url:"https://canva.com", page:null,                  logo:"https://www.google.com/s2/favicons?domain=canva.com&sz=64" },
  { rank:2, name:"Adobe Firefly", company:"Adobe",      category:"creative",       domain:"firefly.adobe.com",    url:"https://firefly.adobe.com", page:null,          logo:"https://www.google.com/s2/favicons?domain=adobe.com&sz=64" },
  { rank:3, name:"ChatGPT",       company:"OpenAI",     category:"creative",       domain:"chatgpt.com",          url:"https://chatgpt.com", page:"chatgpt.html",                logo:"https://www.google.com/s2/favicons?domain=chatgpt.com&sz=64" },
  { rank:4, name:"Midjourney",    company:"Midjourney", category:"creative",       domain:"midjourney.com",       url:"https://midjourney.com", page:null,             logo:"https://www.google.com/s2/favicons?domain=midjourney.com&sz=64" },

  // ── Data & Analytics ──────────────────────────
  { rank:1, name:"ChatGPT",       company:"OpenAI",     category:"data",           domain:"chatgpt.com",          url:"https://chatgpt.com", page:"chatgpt.html",                logo:"https://www.google.com/s2/favicons?domain=chatgpt.com&sz=64" },
  { rank:2, name:"Claude",        company:"Anthropic",  category:"data",           domain:"claude.ai",            url:"https://claude.ai", page:null,                  logo:"https://www.google.com/s2/favicons?domain=claude.ai&sz=64" },
  { rank:3, name:"Gemini",        company:"Google",     category:"data",           domain:"gemini.google.com",    url:"https://gemini.google.com", page:null,          logo:"https://www.google.com/s2/favicons?domain=gemini.google.com&sz=64" },
  { rank:4, name:"Copilot",       company:"Microsoft",  category:"data",           domain:"copilot.microsoft.com",url:"https://copilot.microsoft.com", page:null,      logo:"https://www.google.com/s2/favicons?domain=microsoft.com&sz=64" },

  // ── Agents & Automation ────────────────────────
  { rank:1, name:"n8n",           company:"n8n",        category:"agents",         domain:"n8n.io",               url:"https://n8n.io", page:null,                     logo:"https://www.google.com/s2/favicons?domain=n8n.io&sz=64" },
  { rank:2, name:"Zapier",        company:"Zapier",     category:"agents",         domain:"zapier.com",           url:"https://zapier.com", page:null,                 logo:"https://www.google.com/s2/favicons?domain=zapier.com&sz=64" },
  { rank:3, name:"Make.com",      company:"Make",       category:"agents",         domain:"make.com",             url:"https://make.com", page:null,                   logo:"https://www.google.com/s2/favicons?domain=make.com&sz=64" },
  { rank:4, name:"Lindy",         company:"Lindy",      category:"agents",         domain:"lindy.ai",             url:"https://lindy.ai", page:null,                   logo:"https://www.google.com/s2/favicons?domain=lindy.ai&sz=64" },

  // ── Customer Support ──────────────────────────
  { rank:1, name:"Tidio",         company:"Tidio",      category:"support",        domain:"tidio.com",            url:"https://tidio.com", page:null,                  logo:"https://www.google.com/s2/favicons?domain=tidio.com&sz=64" },
  { rank:2, name:"Freshdesk",     company:"Freshworks", category:"support",        domain:"freshdesk.com",        url:"https://freshdesk.com", page:null,              logo:"https://www.google.com/s2/favicons?domain=freshdesk.com&sz=64" },
  { rank:3, name:"HubSpot",       company:"HubSpot",    category:"support",        domain:"hubspot.com",          url:"https://hubspot.com", page:null,                logo:"https://www.google.com/s2/favicons?domain=hubspot.com&sz=64" },
  { rank:4, name:"Intercom Fin",  company:"Intercom",   category:"support",        domain:"intercom.com",         url:"https://intercom.com", page:null,               logo:"https://www.google.com/s2/favicons?domain=intercom.com&sz=64" },

  // ── Education & Learning ──────────────────────
  { rank:1, name:"NotebookLM",    company:"Google",     category:"education",      domain:"notebooklm.google.com",url:"https://notebooklm.google.com", page:null,      logo:"https://www.google.com/s2/favicons?domain=notebooklm.google.com&sz=64" },
  { rank:2, name:"ChatGPT",       company:"OpenAI",     category:"education",      domain:"chatgpt.com",          url:"https://chatgpt.com", page:"chatgpt.html",                logo:"https://www.google.com/s2/favicons?domain=chatgpt.com&sz=64" },
  { rank:3, name:"Perplexity",    company:"Perplexity", category:"education",      domain:"perplexity.ai",        url:"https://perplexity.ai", page:null,              logo:"https://www.google.com/s2/favicons?domain=perplexity.ai&sz=64" },
  { rank:4, name:"Khanmigo",      company:"Khan Academy",category:"education",     domain:"khanacademy.org",      url:"https://khanacademy.org", page:null,            logo:"https://www.google.com/s2/favicons?domain=khanacademy.org&sz=64" },

  // ── Avatars & Presenters ──────────────────────
  { rank:1, name:"HeyGen",        company:"HeyGen",     category:"avatars",        domain:"heygen.com",           url:"https://heygen.com", page:null,                 logo:"https://www.google.com/s2/favicons?domain=heygen.com&sz=64" },
  { rank:2, name:"Synthesia",     company:"Synthesia",  category:"avatars",        domain:"synthesia.io",         url:"https://synthesia.io", page:null,               logo:"https://www.google.com/s2/favicons?domain=synthesia.io&sz=64" },
  { rank:3, name:"Colossyan",     company:"Colossyan",  category:"avatars",        domain:"colossyan.com",        url:"https://colossyan.com", page:null,              logo:"https://www.google.com/s2/favicons?domain=colossyan.com&sz=64" },
  { rank:4, name:"D-ID",          company:"D-ID",       category:"avatars",        domain:"d-id.com",             url:"https://d-id.com", page:null,                   logo:"https://www.google.com/s2/favicons?domain=d-id.com&sz=64" },

  // ── 3D Generation ─────────────────────────────
  { rank:1, name:"Meshy",         company:"Meshy",      category:"3d",             domain:"meshy.ai",             url:"https://meshy.ai", page:null,                   logo:"https://www.google.com/s2/favicons?domain=meshy.ai&sz=64" },
  { rank:2, name:"Tripo AI",      company:"Tripo",      category:"3d",             domain:"tripo3d.ai",           url:"https://tripo3d.ai", page:null,                 logo:"https://www.google.com/s2/favicons?domain=tripo3d.ai&sz=64" },
  { rank:3, name:"Hyper3D Rodin", company:"Hyper3D",    category:"3d",             domain:"hyper3d.ai",           url:"https://hyper3d.ai", page:null,                 logo:"https://www.google.com/s2/favicons?domain=hyper3d.ai&sz=64" },
  { rank:4, name:"Hunyuan3D",     company:"Tencent",    category:"3d",             domain:"3d.hunyuan.tencent.com",url:"https://3d.hunyuan.tencent.com", page:null,    logo:"https://www.google.com/s2/favicons?domain=tencent.com&sz=64" },

  // ── Chatbot Builders ──────────────────────────
  { rank:1, name:"Botpress",      company:"Botpress",   category:"chatbot",        domain:"botpress.com",         url:"https://botpress.com", page:null,               logo:"https://www.google.com/s2/favicons?domain=botpress.com&sz=64" },
  { rank:2, name:"Voiceflow",     company:"Voiceflow",  category:"chatbot",        domain:"voiceflow.com",        url:"https://voiceflow.com", page:null,              logo:"https://www.google.com/s2/favicons?domain=voiceflow.com&sz=64" },
  { rank:3, name:"Chatbase",      company:"Chatbase",   category:"chatbot",        domain:"chatbase.co",          url:"https://chatbase.co", page:null,                logo:"https://www.google.com/s2/favicons?domain=chatbase.co&sz=64" },
  { rank:4, name:"ManyChat",      company:"ManyChat",   category:"chatbot",        domain:"manychat.com",         url:"https://manychat.com", page:null,               logo:"https://www.google.com/s2/favicons?domain=manychat.com&sz=64" },

  // ── Workspace & Collaboration ─────────────────
  { rank:1, name:"Notion AI",     company:"Notion",     category:"workspace",      domain:"notion.so",            url:"https://notion.so", page:null,                  logo:"https://www.google.com/s2/favicons?domain=notion.so&sz=64" },
  { rank:2, name:"ClickUp",       company:"ClickUp",    category:"workspace",      domain:"clickup.com",          url:"https://clickup.com", page:null,                logo:"https://www.google.com/s2/favicons?domain=clickup.com&sz=64" },
  { rank:3, name:"Slack AI",      company:"Slack",      category:"workspace",      domain:"slack.com",            url:"https://slack.com", page:null,                  logo:"https://www.google.com/s2/favicons?domain=slack.com&sz=64" },
  { rank:4, name:"Miro AI",       company:"Miro",       category:"workspace",      domain:"miro.com",             url:"https://miro.com", page:null,                   logo:"https://www.google.com/s2/favicons?domain=miro.com&sz=64" },

  // ── Open Source AI ────────────────────────────
  { rank:1, name:"HuggingFace",   company:"HuggingFace",category:"opensource",     domain:"huggingface.co",       url:"https://huggingface.co", page:null,             logo:"https://www.google.com/s2/favicons?domain=huggingface.co&sz=64" },
  { rank:2, name:"Ollama",        company:"Ollama",     category:"opensource",     domain:"ollama.com",           url:"https://ollama.com", page:null,                 logo:"https://www.google.com/s2/favicons?domain=ollama.com&sz=64" },
  { rank:3, name:"Open WebUI",    company:"Open WebUI", category:"opensource",     domain:"openwebui.com",        url:"https://openwebui.com", page:null,              logo:"https://www.google.com/s2/favicons?domain=openwebui.com&sz=64" },
  { rank:4, name:"ComfyUI",       company:"ComfyUI",    category:"opensource",     domain:"comfyui.org",          url:"https://comfyui.org", page:null,                logo:"https://www.google.com/s2/favicons?domain=comfyui.org&sz=64" },

  // ── Marketing & Ads ───────────────────────────
  { rank:1, name:"Jasper",        company:"Jasper",     category:"marketing",      domain:"jasper.ai",            url:"https://jasper.ai", page:null,                  logo:"https://www.google.com/s2/favicons?domain=jasper.ai&sz=64" },
  { rank:2, name:"AdCreative.ai", company:"AdCreative", category:"marketing",      domain:"adcreative.ai",        url:"https://adcreative.ai", page:null,              logo:"https://www.google.com/s2/favicons?domain=adcreative.ai&sz=64" },
  { rank:3, name:"HubSpot",       company:"HubSpot",    category:"marketing",      domain:"hubspot.com",          url:"https://hubspot.com", page:null,                logo:"https://www.google.com/s2/favicons?domain=hubspot.com&sz=64" },
  { rank:4, name:"Canva",         company:"Canva",      category:"marketing",      domain:"canva.com",            url:"https://canva.com", page:null,                  logo:"https://www.google.com/s2/favicons?domain=canva.com&sz=64" },

  // ── SEO & Content Strategy ────────────────────
  { rank:1, name:"Semrush AI",    company:"Semrush",    category:"seo",            domain:"semrush.com",          url:"https://semrush.com", page:null,                logo:"https://www.google.com/s2/favicons?domain=semrush.com&sz=64" },
  { rank:2, name:"Surfer SEO",    company:"Surfer",     category:"seo",            domain:"surferseo.com",        url:"https://surferseo.com", page:null,              logo:"https://www.google.com/s2/favicons?domain=surferseo.com&sz=64" },
  { rank:3, name:"Ahrefs",        company:"Ahrefs",     category:"seo",            domain:"ahrefs.com",           url:"https://ahrefs.com", page:null,                 logo:"https://www.google.com/s2/favicons?domain=ahrefs.com&sz=64" },
  { rank:4, name:"Clearscope",    company:"Clearscope", category:"seo",            domain:"clearscope.io",        url:"https://clearscope.io", page:null,              logo:"https://www.google.com/s2/favicons?domain=clearscope.io&sz=64" },

  // ── Social Media AI ───────────────────────────
  { rank:1, name:"Buffer",        company:"Buffer",     category:"social",         domain:"buffer.com",           url:"https://buffer.com", page:null,                 logo:"https://www.google.com/s2/favicons?domain=buffer.com&sz=64" },
  { rank:2, name:"Socialbee",     company:"Socialbee",  category:"social",         domain:"socialbee.com",        url:"https://socialbee.com", page:null,              logo:"https://www.google.com/s2/favicons?domain=socialbee.com&sz=64" },
  { rank:3, name:"Predis.ai",     company:"Predis",     category:"social",         domain:"predis.ai",            url:"https://predis.ai", page:null,                  logo:"https://www.google.com/s2/favicons?domain=predis.ai&sz=64" },
  { rank:4, name:"Canva Magic",   company:"Canva",      category:"social",         domain:"canva.com",            url:"https://canva.com", page:null,                  logo:"https://www.google.com/s2/favicons?domain=canva.com&sz=64" },

  // ── Video Editing ─────────────────────────────
  { rank:1, name:"Adobe Premiere",company:"Adobe",      category:"video-edit",     domain:"adobe.com",            url:"https://adobe.com/products/premiere.html", page:null,logo:"https://www.google.com/s2/favicons?domain=adobe.com&sz=64" },
  { rank:2, name:"CapCut",        company:"ByteDance",  category:"video-edit",     domain:"capcut.com",           url:"https://capcut.com", page:null,                 logo:"https://www.google.com/s2/favicons?domain=capcut.com&sz=64" },
  { rank:3, name:"Descript",      company:"Descript",   category:"video-edit",     domain:"descript.com",         url:"https://descript.com", page:null,               logo:"https://www.google.com/s2/favicons?domain=descript.com&sz=64" },
  { rank:4, name:"Runway",        company:"Runway",     category:"video-edit",     domain:"runwayml.com",         url:"https://runwayml.com", page:null,               logo:"https://www.google.com/s2/favicons?domain=runwayml.com&sz=64" },

  // ── Voice & Speech ────────────────────────────
  { rank:1, name:"ElevenLabs",    company:"ElevenLabs", category:"voice",          domain:"elevenlabs.io",        url:"https://elevenlabs.io", page:null,              logo:"https://www.google.com/s2/favicons?domain=elevenlabs.io&sz=64" },
  { rank:2, name:"Murf AI",       company:"Murf",       category:"voice",          domain:"murf.ai",              url:"https://murf.ai", page:null,                    logo:"https://www.google.com/s2/favicons?domain=murf.ai&sz=64" },
  { rank:3, name:"Fish Audio",    company:"Fish Audio", category:"voice",          domain:"fish.audio",           url:"https://fish.audio", page:null,                 logo:"https://www.google.com/s2/favicons?domain=fish.audio&sz=64" },
  { rank:4, name:"PlayHT",        company:"PlayHT",     category:"voice",          domain:"play.ht",              url:"https://play.ht", page:null,                    logo:"https://www.google.com/s2/favicons?domain=play.ht&sz=64" },

  // ── Translation & Language ────────────────────
  { rank:1, name:"DeepL",         company:"DeepL",      category:"translation",    domain:"deepl.com",            url:"https://deepl.com", page:null,                  logo:"https://www.google.com/s2/favicons?domain=deepl.com&sz=64" },
  { rank:2, name:"Google Translate",company:"Google",   category:"translation",    domain:"translate.google.com", url:"https://translate.google.com", page:null,       logo:"https://www.google.com/s2/favicons?domain=google.com&sz=64" },
  { rank:3, name:"ChatGPT",       company:"OpenAI",     category:"translation",    domain:"chatgpt.com",          url:"https://chatgpt.com", page:"chatgpt.html",                logo:"https://www.google.com/s2/favicons?domain=chatgpt.com&sz=64" },
  { rank:4, name:"Claude",        company:"Anthropic",  category:"translation",    domain:"claude.ai",            url:"https://claude.ai", page:null,                  logo:"https://www.google.com/s2/favicons?domain=claude.ai&sz=64" },

  // ── Finance & Business AI ─────────────────────
  { rank:1, name:"ChatGPT",       company:"OpenAI",     category:"finance",        domain:"chatgpt.com",          url:"https://chatgpt.com", page:"chatgpt.html",                logo:"https://www.google.com/s2/favicons?domain=chatgpt.com&sz=64" },
  { rank:2, name:"Microsoft Copilot",company:"Microsoft",category:"finance",       domain:"copilot.microsoft.com",url:"https://copilot.microsoft.com", page:null,      logo:"https://www.google.com/s2/favicons?domain=microsoft.com&sz=64" },
  { rank:3, name:"Datarails",     company:"Datarails",  category:"finance",        domain:"datarails.com",        url:"https://datarails.com", page:null,              logo:"https://www.google.com/s2/favicons?domain=datarails.com&sz=64" },
  { rank:4, name:"Ramp",          company:"Ramp",       category:"finance",        domain:"ramp.com",             url:"https://ramp.com", page:null,                   logo:"https://www.google.com/s2/favicons?domain=ramp.com&sz=64" },

  // ── Legal & Document AI ───────────────────────
  { rank:1, name:"CoCounsel",     company:"Thomson Reuters",category:"legal",      domain:"thomsonreuters.com",   url:"https://thomsonreuters.com/cocounsel", page:null,logo:"https://www.google.com/s2/favicons?domain=thomsonreuters.com&sz=64" },
  { rank:2, name:"Harvey AI",     company:"Harvey",     category:"legal",          domain:"harvey.ai",            url:"https://harvey.ai", page:null,                  logo:"https://www.google.com/s2/favicons?domain=harvey.ai&sz=64" },
  { rank:3, name:"Spellbook",     company:"Spellbook",  category:"legal",          domain:"spellbook.legal",      url:"https://spellbook.legal", page:null,            logo:"https://www.google.com/s2/favicons?domain=spellbook.legal&sz=64" },
  { rank:4, name:"Lexis+ AI",     company:"LexisNexis", category:"legal",          domain:"lexisnexis.com",       url:"https://lexisnexis.com", page:null,             logo:"https://www.google.com/s2/favicons?domain=lexisnexis.com&sz=64" },

  // ── Healthcare & Wellness AI ──────────────────
  { rank:1, name:"Ada Health",    company:"Ada",        category:"healthcare",     domain:"ada.com",              url:"https://ada.com", page:null,                    logo:"https://www.google.com/s2/favicons?domain=ada.com&sz=64" },
  { rank:2, name:"Nabla",         company:"Nabla",      category:"healthcare",     domain:"nabla.com",            url:"https://nabla.com", page:null,                  logo:"https://www.google.com/s2/favicons?domain=nabla.com&sz=64" },
  { rank:3, name:"Babylon Health",company:"Babylon",    category:"healthcare",     domain:"babylonhealth.com",    url:"https://babylonhealth.com", page:null,          logo:"https://www.google.com/s2/favicons?domain=babylonhealth.com&sz=64" },
  { rank:4, name:"Woebot",        company:"Woebot",     category:"healthcare",     domain:"woebothealth.com",     url:"https://woebothealth.com", page:null,           logo:"https://www.google.com/s2/favicons?domain=woebothealth.com&sz=64" },

  // ── HR & Recruitment AI ───────────────────────
  { rank:1, name:"Workday AI",    company:"Workday",    category:"hr",             domain:"workday.com",          url:"https://workday.com", page:null,                logo:"https://www.google.com/s2/favicons?domain=workday.com&sz=64" },
  { rank:2, name:"HireVue",       company:"HireVue",    category:"hr",             domain:"hirevue.com",          url:"https://hirevue.com", page:null,                logo:"https://www.google.com/s2/favicons?domain=hirevue.com&sz=64" },
  { rank:3, name:"Paradox",       company:"Paradox",    category:"hr",             domain:"paradox.ai",           url:"https://paradox.ai", page:null,                 logo:"https://www.google.com/s2/favicons?domain=paradox.ai&sz=64" },
  { rank:4, name:"Eightfold AI",  company:"Eightfold",  category:"hr",             domain:"eightfold.ai",         url:"https://eightfold.ai", page:null,               logo:"https://www.google.com/s2/favicons?domain=eightfold.ai&sz=64" },

];
const MORE_TOOLS = {
  chat:["Microsoft Copilot|Microsoft|copilot.microsoft.com","Grok|xAI|grok.com","DeepSeek|DeepSeek|deepseek.com","Le Chat|Mistral|chat.mistral.ai","Meta AI|Meta|meta.ai"],
  coding:["Windsurf|Windsurf|windsurf.com","Replit|Replit|replit.com","Bolt|StackBlitz|bolt.new","Lovable|Lovable|lovable.dev","Tabnine|Tabnine|tabnine.com"],
  image:["Gemini|Google|gemini.google.com","Leonardo AI|Leonardo|leonardo.ai","Ideogram|Ideogram|ideogram.ai","Stability AI|Stability|stability.ai","Recraft|Recraft|recraft.ai"],
  "video-gen":["Pika|Pika|pika.art","Luma Dream Machine|Luma|lumalabs.ai","Hailuo AI|MiniMax|hailuoai.video","PixVerse|PixVerse|pixverse.ai"],
  music:["Mubert|Mubert|mubert.com","Stable Audio|Stability|stableaudio.com","AIVA|AIVA|aiva.ai","Beatoven.ai|Beatoven|beatoven.ai","Boomy|Boomy|boomy.com"],
  writing:["Grammarly|Grammarly|grammarly.com","QuillBot|QuillBot|quillbot.com","Rytr|Rytr|rytr.me","Sudowrite|Sudowrite|sudowrite.com","Wordtune|AI21|wordtune.com"],
  research:["SciSpace|SciSpace|typeset.io","Scite|Scite|scite.ai","Semantic Scholar|Allen AI|semanticscholar.org","ResearchRabbit|ResearchRabbit|researchrabbit.ai"],
  search:["You.com|You.com|you.com","Phind|Phind|phind.com","Kagi|Kagi|kagi.com","Exa|Exa|exa.ai"],
  productivity:["Otter.ai|Otter|otter.ai","Fireflies|Fireflies|fireflies.ai","Reclaim|Reclaim|reclaim.ai","Taskade|Taskade|taskade.com"],
  design:["Framer|Framer|framer.com","Visily|Visily|visily.com","Stitch|Google|stitch.withgoogle.com","Relume|Relume|relume.io"],
  creative:["Leonardo AI|Leonardo|leonardo.ai","Kittl|Kittl|kittl.com","Krea|Krea|krea.ai","Playground|Playground|playground.com"],
  data:["Julius AI|Julius|julius.ai","Power BI|Microsoft|powerbi.microsoft.com","Tableau|Salesforce|tableau.com","Hex|Hex|hex.tech"],
  agents:["Relevance AI|Relevance|relevanceai.com","CrewAI|CrewAI|crewai.com","Gumloop|Gumloop|gumloop.com","Flowise|Flowise|flowiseai.com","Manus|Manus|manus.im"],
  support:["Zendesk AI|Zendesk|zendesk.com","Ada|Ada|ada.cx","Gorgias|Gorgias|gorgias.com","Sierra|Sierra|sierra.ai"],
  education:["Duolingo|Duolingo|duolingo.com","Quizlet|Quizlet|quizlet.com","Socratic|Google|socratic.org","Brainly|Brainly|brainly.com"],
  avatars:["Hour One|Hour One|hourone.ai","Elai.io|Elai|elai.io","Tavus|Tavus|tavus.io","DeepBrain AI|DeepBrain|deepbrain.io"],
  "3d":["Sloyd|Sloyd|sloyd.ai","Kaedim|Kaedim|kaedim3d.com","CSM|CSM|csm.ai","Spline AI|Spline|spline.design"],
  chatbot:["Landbot|Landbot|landbot.io","Rasa|Rasa|rasa.com","Dialogflow|Google|cloud.google.com","Kommunicate|Kommunicate|kommunicate.io"],
  workspace:["Asana|Asana|asana.com","monday.com|monday|monday.com","Coda|Coda|coda.io","Airtable|Airtable|airtable.com"],
  opensource:["LM Studio|LM Studio|lmstudio.ai","Jan|Jan|jan.ai","LangChain|LangChain|langchain.com","Replicate|Replicate|replicate.com"],
  marketing:["Mailchimp|Intuit|mailchimp.com","Madgicx|Madgicx|madgicx.com","Copy.ai|Copy.ai|copy.ai","Predis.ai|Predis|predis.ai"],
  seo:["Frase|Frase|frase.io","MarketMuse|MarketMuse|marketmuse.com","NeuronWriter|Neuron|neuronwriter.com","Moz|Moz|moz.com"],
  social:["Hootsuite|Hootsuite|hootsuite.com","Sprout Social|Sprout|sproutsocial.com","Later|Later|later.com","Flick|Flick|flick.social"],
  "video-edit":["Opus Clip|Opus|opus.pro","VEED|VEED|veed.io","Kapwing|Kapwing|kapwing.com","InVideo AI|InVideo|invideo.io","DaVinci Resolve|Blackmagic|blackmagicdesign.com"],
  voice:["Speechify|Speechify|speechify.com","WellSaid Labs|WellSaid|wellsaidlabs.com","Resemble AI|Resemble|resemble.ai","LOVO|LOVO|lovo.ai"],
  translation:["Microsoft Translator|Microsoft|translator.microsoft.com","Gemini|Google|gemini.google.com","Reverso|Reverso|reverso.net","Lokalise|Lokalise|lokalise.com"],
  finance:["Gemini|Google|gemini.google.com","Claude|Anthropic|claude.ai","Brex|Brex|brex.com","Pigment|Pigment|gopigment.com"],
  legal:["Luminance|Luminance|luminance.com","Ironclad|Ironclad|ironcladapp.com","Robin AI|Robin AI|robinai.com","Legora|Legora|legora.com"],
  healthcare:["Abridge|Abridge|abridge.com","Suki|Suki|suki.ai","Wysa|Wysa|wysa.com","K Health|K Health|khealth.com"],
  hr:["Textio|Textio|textio.com","Lattice|Lattice|lattice.com","hireEZ|hireEZ|hireez.com","Beamery|Beamery|beamery.com"]
};

Object.entries(MORE_TOOLS).forEach(([category, list]) => {
  list.forEach((s, i) => {
    const [name, company, domain] = s.split("|");
    AI_TOOLS.push({ rank: 5 + i, name, company, category, domain,
      url: "https://" + domain, page: null,
      logo: `https://www.google.com/s2/favicons?domain=${domain}&sz=64` });
  });
});
// Category display names + keywords for matching
const CATEGORIES = [
  { id:"chat",        label:"Chat & General AI",          keywords:["chat","general","ai assistant","talk","conversation"] },
  { id:"coding",      label:"Coding & Developer Tools",   keywords:["code","coding","develop","program","programming","debug","debugging","syntax","c++","python","java","c","programming"] },
  { id:"image",       label:"Image Generation",           keywords:["image","photo","picture","art","illustration","pic","brochure","icons","magazine","img","frame"] },
  { id:"video-gen",   label:"Video Generation",           keywords:["video","clip","visual","clips","reels","videos","shorts","short videos"] },
  { id:"music",       label:"Music & Audio Generation",   keywords:["music","audio","song","sound","songs","tune","bgm","background music","melody","rhythm","podcast","beat","karoke"] },
  { id:"writing",     label:"Writing & Copywriting",      keywords:["write","writing","copy","content","blog","essay","article"] },
  { id:"research",    label:"Research & Knowledge",       keywords:["research","knowledge","study","academic","paper","learn"] },
  { id:"search",      label:"Search & Discovery",         keywords:["search","find","discover","browse","look up"] },
  { id:"productivity",label:"Productivity & Workflow",    keywords:["product","workflow","task","manage","organiz","schedule"] },
  { id:"design",      label:"Design & UI Tools",          keywords:["design","ui","ux","interface","prototype","wireframe"] },
  { id:"creative",    label:"Creative Tools",             keywords:["creativ","idea","brainstorm","inspiration"] },
  { id:"data",        label:"Data & Analytics",           keywords:["data","analyt","insight","chart","visual","spreadsheet"] },
  { id:"agents",      label:"Agents & Automation",        keywords:["agent","automat","workflow","integrat","no-code","n8n","zapier","make"] },
  { id:"support",     label:"Customer Support AI",        keywords:["support","customer","helpdesk","ticket","service","chat bot"] },
  { id:"education",   label:"Education & Learning",       keywords:["educat","learn","teach","student","school","course","tutor"] },
  { id:"avatars",     label:"Avatars & Presenters",       keywords:["avatar","presenter","talking head","heygen","synthesia"] },
  { id:"3d",          label:"3D Generation",              keywords:["3d","three d","model","object","mesh"] },
  { id:"chatbot",     label:"Chatbot Builders",           keywords:["chatbot","bot build","voiceflow","botpress"] },
  { id:"workspace",   label:"Workspace & Collaboration",  keywords:["workspace","collaborat","team","notion","slack","miro"] },
  { id:"opensource",  label:"Open Source AI",             keywords:["open source","opensource","huggingface","ollama","local"] },
  { id:"marketing",   label:"Marketing & Ads",            keywords:["market","ad","advertis","campaign","brand"] },
  { id:"seo",         label:"SEO & Content Strategy",     keywords:["seo","content strateg","keyword","rank","organic"] },
  { id:"social",      label:"Social Media AI",            keywords:["social","instagram","twitter","linkedin","facebook","post"] },
  { id:"video-edit",  label:"Video Editing",              keywords:["video edit","edit video","cut","trim","capcut","descript"] },
  { id:"voice",       label:"Voice & Speech",             keywords:["voice","speech","tts","text to speech","clone","narrat"] },
  { id:"translation", label:"Translation & Language",     keywords:["translat","language","multilingual","deepl"] },
  { id:"finance",     label:"Finance & Business AI",      keywords:["financ","business","account","invest","budget","money"] },
  { id:"legal",       label:"Legal & Document AI",        keywords:["legal","law","contract","document","compliance"] },
  { id:"healthcare",  label:"Healthcare & Wellness AI",   keywords:["health","medical","wellness","doctor","diagnos","mental"] },
  { id:"hr",          label:"HR & Recruitment AI",        keywords:["hr","recruit","hire","talent","employee","interview"] },
];

// Get the link to use for a tool card — dedicated page if it exists, else dynamic tool-page.html
function getToolLink(tool) {
  if (tool.page) return tool.page;
  return `tool-page.html?domain=${encodeURIComponent(tool.domain)}&name=${encodeURIComponent(tool.name)}`;
}

function getMoreTools(categoryId) {
  return AI_TOOLS
    .filter(t => t.category === categoryId && t.rank > 4)
    .sort((a, b) => a.rank - b.rank);
}

function getToolLinkTarget(tool) {
  return "_self"; // everything now opens inside Nav AI
}

// Get top 4 tools for a category
function getTopTools(categoryId) {
  return AI_TOOLS
    .filter(t => t.category === categoryId)
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 4);
}

// Match user message to a category
function matchCategory(userMessage) {
  const msg = userMessage.toLowerCase();
  for (const cat of CATEGORIES) {
    if (cat.keywords.some(kw => msg.includes(kw))) {
      return cat;
    }
  }
  return null;
}