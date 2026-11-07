-- Seed Data for Quick-Setup AI Learning Platform
-- Tools, Guides, and Guide Steps

-- Clear existing data if needed (cascade)
TRUNCATE TABLE guide_steps, guides, ai_tools CASCADE;

-- 1. Insert AI Tools
INSERT INTO ai_tools (id, name, slug, description, category, status, website_url) VALUES
(
  'a1000000-0000-0000-0000-000000000001',
  'Ollama',
  'ollama',
  'Run, customize, and create large language models locally on macOS, Linux, and Windows with a single command.',
  'LLM Inference',
  'STABLE',
  'https://ollama.com'
),
(
  'a2000000-0000-0000-0000-000000000002',
  'vLLM',
  'vllm',
  'A high-throughput and memory-efficient inference and serving engine for LLMs featuring PagedAttention and OpenAI-compatible API.',
  'LLM Serving',
  'STABLE',
  'https://vllm.ai'
),
(
  'a3000000-0000-0000-0000-000000000003',
  'Cursor',
  'cursor',
  'An AI-first code editor built on VS Code, engineered to boost developer productivity with multi-file reasoning and terminal auto-run.',
  'AI Development',
  'STABLE',
  'https://cursor.com'
),
(
  'a4000000-0000-0000-0000-000000000004',
  'LangChain',
  'langchain',
  'A framework for developing applications powered by large language models, providing composable abstractions and tooling.',
  'AI Framework',
  'STABLE',
  'https://langchain.com'
),
(
  'a5000000-0000-0000-0000-000000000005',
  'AUTOMATIC1111 Stable Diffusion WebUI',
  'automatic1111',
  'A comprehensive browser interface based on Gradio for Stable Diffusion and SDXL models with extensive extensions ecosystem.',
  'Generative Media',
  'BETA',
  'https://github.com/AUTOMATIC1111/stable-diffusion-webui'
);

-- 2. Insert Guides
INSERT INTO guides (id, tool_id, title, summary, difficulty_level, estimated_time) VALUES
(
  'b1000000-0000-0000-0000-000000000001',
  'a1000000-0000-0000-0000-000000000001',
  'Running Llama 3 & DeepSeek Locally with Ollama',
  'Learn how to install Ollama, pull optimized quantized models, test interactive CLI chats, and expose local REST API endpoints.',
  'Beginner',
  10
),
(
  'b2000000-0000-0000-0000-000000000002',
  'a2000000-0000-0000-0000-000000000002',
  'Production LLM Serving with vLLM & PagedAttention',
  'Deploy high-throughput inference server with OpenAI-compatible API endpoints utilizing GPU memory management techniques.',
  'Intermediate',
  20
),
(
  'b3000000-0000-0000-0000-000000000003',
  'a3000000-0000-0000-0000-000000000003',
  'Optimizing Developer Velocity with Cursor IDE & Rules',
  'Configure project-specific .cursorrules, integrate custom AI models, and master Composer multi-file editing workflows.',
  'Beginner',
  15
);

-- 3. Insert Guide Steps for Ollama
INSERT INTO guide_steps (id, guide_id, step_number, title, content_markdown, code_snippet) VALUES
(
  'c1000000-0000-0000-0000-000000000001',
  'b1000000-0000-0000-0000-000000000001',
  1,
  'Install Ollama CLI',
  'Download and install Ollama on your system. Ollama automatically detects NVIDIA CUDA GPUs, Apple Silicon Metal, or falls back to optimized CPU instruction sets.',
  'curl -fsSL https://ollama.com/install.sh | sh'
),
(
  'c2000000-0000-0000-0000-000000000002',
  'b1000000-0000-0000-0000-000000000001',
  2,
  'Pull and Run Your First Model',
  'Fetch the Meta Llama 3 8B model. Ollama downloads the weights and launches an interactive chat session in your terminal immediately.',
  'ollama run llama3'
),
(
  'c3000000-0000-0000-0000-000000000003',
  'b1000000-0000-0000-0000-000000000001',
  3,
  'Interact with Ollama via HTTP REST API',
  'Ollama runs a background daemon on port 11434. You can send JSON requests directly to stream responses or generate completions from any programming language.',
  'curl http://localhost:11434/api/generate -d ''{\n  "model": "llama3",\n  "prompt": "Explain Quantum Computing in one short sentence.",\n  "stream": false\n}'''
),
(
  'c4000000-0000-0000-0000-000000000004',
  'b1000000-0000-0000-0000-000000000001',
  4,
  'Create a Custom Model with a Modelfile',
  'Customize temperature, system prompt persona, and context window using a Modelfile to match your project requirements.',
  'cat << ''EOF'' > Modelfile\nFROM llama3\nPARAMETER temperature 0.3\nSYSTEM """You are a senior software architect assisting with clean code and security reviews."""\nEOF\n\nollama create code-architect -f ./Modelfile\nollama run code-architect'
);

-- 4. Insert Guide Steps for vLLM
INSERT INTO guide_steps (id, guide_id, step_number, title, content_markdown, code_snippet) VALUES
(
  'd1000000-0000-0000-0000-000000000001',
  'b2000000-0000-0000-0000-000000000002',
  1,
  'Create Virtual Environment & Install vLLM',
  'Ensure Python 3.10+ and CUDA 12.1+ are installed. Install vLLM using pip inside an isolated virtual environment.',
  'python3 -m venv vllm-env\nsource vllm-env/bin/activate\npip install --upgrade pip\npip install vllm'
),
(
  'd2000000-0000-0000-0000-000000000002',
  'b2000000-0000-0000-0000-000000000002',
  2,
  'Launch OpenAI-Compatible API Server',
  'Start the vLLM server pointing to an open-weights HuggingFace model. vLLM automatically downloads weights and warms up the KV cache with PagedAttention.',
  'python3 -m vllm.entrypoints.openai.api_server \\\n  --model mistralai/Mistral-7B-Instruct-v0.2 \\\n  --port 8000 \\\n  --gpu-memory-utilization 0.9'
),
(
  'd3000000-0000-0000-0000-000000000003',
  'b2000000-0000-0000-0000-000000000002',
  3,
  'Test Inference via OpenAI Client SDK',
  'Because vLLM replicates the OpenAI Chat Completions API format, you can swap the baseURL in the standard OpenAI SDK without changing your app code.',
  'from openai import OpenAI\n\nclient = OpenAI(\n    base_url="http://localhost:8000/v1",\n    api_key="token-not-needed",\n)\n\nresponse = client.chat.completions.create(\n    model="mistralai/Mistral-7B-Instruct-v0.2",\n    messages=[{"role": "user", "content": "Hello vLLM!"}],\n)\nprint(response.choices[0].message.content)'
),
(
  'd4000000-0000-0000-0000-000000000004',
  'b2000000-0000-0000-0000-000000000002',
  4,
  'Benchmark Performance & Throughput',
  'Use vLLM built-in benchmark utilities to measure tokens-per-second and request latency under high concurrent load.',
  'python3 -m vllm.entrypoints.openai.benchmark_serving \\\n  --backend vllm \\\n  --model mistralai/Mistral-7B-Instruct-v0.2 \\\n  --dataset-name sharegpt \\\n  --num-prompts 100 \\\n  --request-rate 10'
);

-- 5. Insert Guide Steps for Cursor
INSERT INTO guide_steps (id, guide_id, step_number, title, content_markdown, code_snippet) VALUES
(
  'e1000000-0000-0000-0000-000000000001',
  'b3000000-0000-0000-0000-000000000003',
  1,
  'Install Cursor & Import VS Code Extensions',
  'Download and install Cursor. During onboarding, choose "Import VS Code extensions, keybindings, and settings" for zero-friction migration.',
  '# For Debian/Ubuntu Linux\ncurl -fsSL https://cursor.com/download/linux -o cursor.AppImage\nchmod +x cursor.AppImage\n./cursor.AppImage'
),
(
  'e2000000-0000-0000-0000-000000000002',
  'b3000000-0000-0000-0000-000000000003',
  2,
  'Create Project .cursorrules Configuration',
  'Define strict coding standards, preferred libraries, and code generation rules in the root of your repository.',
  'cat << ''EOF'' > .cursorrules\nYou are an expert full-stack developer working on Next.js 14 and Supabase.\n- Always use TypeScript with strict types, no any.\n- Prefer Server Components and Server Actions.\n- Use Tailwind CSS and Shadcn UI conventions.\n- Wrap Server Actions with try/catch returning standardized ActionResponse.\nEOF'
),
(
  'e3000000-0000-0000-0000-000000000003',
  'b3000000-0000-0000-0000-000000000003',
  3,
  'Multi-File Edits with Composer (Ctrl+I / Cmd+I)',
  'Open Composer window with Cmd+I (macOS) or Ctrl+I (Linux/Windows). Mention specific files with @filename or reference git diffs with @diff.',
  '# Composer shortcut:\n# Linux/Windows: Ctrl + I\n# macOS: Cmd + I\n# Reference symbols: @filename, @codebase, @git'
),
(
  'e4000000-0000-0000-0000-000000000004',
  'b3000000-0000-0000-0000-000000000003',
  4,
  'Connect Local Ollama to Cursor Models',
  'Navigate to Cursor Settings -> Models -> Add Custom Model. Add your local Ollama model name and point the custom API server to http://localhost:11434/v1.',
  '# Local endpoint:\nURL: http://localhost:11434/v1\nAPI Key: ollama\nModel name: llama3:latest'
);
