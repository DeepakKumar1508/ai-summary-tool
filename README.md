# ai-summary-tool# AI Summary Tool

A simple CLI tool that takes unstructured text and generates a structured summary using an LLM API.

## Features

* One sentence summary
* Three key points
* Sentiment analysis (positive / neutral / negative)

## Setup

1. Clone the repository:

```
git clone https://github.com/your-username/ai-summary-tool.git
cd ai-summary-tool
```

2. Install dependencies:

```
npm install
```

3. Create a `.env` file:

```
OPENAI_API_KEY=your_api_key_here
```

## Usage

Run the tool with:

```
node index.js "Your text here"
```

OR

```
node index.js sample.txt
```

## Example Output

```
{
  "summary": "AI is transforming industries by automating tasks and improving efficiency.",
  "key_points": [
    "AI enhances productivity",
    "Reduces manual work",
    "Supports decision-making"
  ],
  "sentiment": "positive"
}
```

## LLM Used

OpenAI GPT-4o-mini

## Prompt Design

The prompt is structured to extract:

* A concise summary
* Exactly three key insights
* A clear sentiment label

The output is enforced in JSON format for consistency and readability.

## Improvements (Future Work)

* Add batch processing
* Improve error handling
* Add CLI flags for customization
* Build a simple web UI

## Trade-offs

* Focused on simplicity over advanced validation
* Minimal error handling to stay within time constraints
