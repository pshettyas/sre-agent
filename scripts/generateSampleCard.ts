import * as fs from 'fs';
import * as path from 'path';

const sampleCard = {
  type: "AdaptiveCard",
  body: [
    { type: "TextBlock", text: "🚀 Sample Investigation Card" },
    { type: "TextBlock", text: "Quote Number: 883421" },
    { type: "TextBlock", text: "Policy Number: ABC123456" },
    { type: "TextBlock", text: "Status: Sample Mode" },
    { type: "ActionSet", actions: [
      { type: "Action.OpenUrl", title: "View FullStory Session", url: "https://www.fullstory.com/sample-session" },
      { type: "Action.OpenUrl", title: "View Elasticsearch Logs", url: "https://www.elastic.co/sample-query" },
      { type: "Action.Submit", title: "Create Jira Task", data: { action: "create_jira" } }
    ]}
  ],
  version: "1.4"
};

fs.writeFileSync(path.join(__dirname,'../sample-adaptive-card.json'), JSON.stringify(sampleCard, null, 2));
console.log('Sample Adaptive Card generated at sample-adaptive-card.json');