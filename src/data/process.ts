export const steps = [
  { title: 'Find the problem', text: 'I start with who is stuck and why, then write down what a good result would look like.' },
  { title: 'Research and plan', text: 'I compare approaches, choose the architecture and break the work into stages.' },
  { title: 'Design the product', text: 'I collect references, map the user’s path and settle the look before the code.' },
  { title: 'Build with AI', text: 'I brief AI assistants in detail to write features, study code and work through bugs.' },
  { title: 'Connect the parts', text: 'Interfaces, APIs, databases and sign-in come together and have to agree.' },
  { title: 'Test and refine', text: 'I use it, break it and read the code. What I can’t explain goes back a step.' },
  { title: 'Release and improve', text: 'I deploy, watch how it behaves and keep improving it.' },
];

/** The outline I follow when I brief an AI assistant, then the same outline for real kinds of work. */
export const briefParts = ['Goal', 'Context', 'Limits', 'Order', 'Proof'];

export const briefs = [
  {
    task: 'The outline',
    lines: [
      'What should exist at the end, and who it is for.',
      'The code, designs and decisions that already exist.',
      'What must not change, and what must never be made up.',
      'Research first, then a plan, then the build in stages.',
      'The tests and checks that show it works.',
    ],
  },
  {
    task: 'Plan a feature',
    lines: [
      'Let people search the text inside their own documents.',
      'Read how files are stored and indexed today before you suggest anything.',
      'Keep files where they are. Add no paid service.',
      'Compare two approaches, recommend one, then split it into small stages.',
      'List what I should be able to do after each stage.',
    ],
  },
  {
    task: 'Build a screen',
    lines: [
      'A sign-in page that works as well on a small phone as on a laptop.',
      'Use the colours, type and components already in the project.',
      'No new design style. No buttons that do nothing.',
      'Layout first, then states for loading, errors and success.',
      'Show me it at three screen sizes, and using only the keyboard.',
    ],
  },
  {
    task: 'Fix a bug',
    lines: [
      'Messages sometimes arrive twice after the connection drops.',
      'Here are the steps, the log and the file that handles reconnecting.',
      'Don’t hide the duplicate. Find out why it is sent.',
      'Reproduce it, explain the cause, then change as little as possible.',
      'A test that fails before the fix and passes after it.',
    ],
  },
  {
    task: 'Review code',
    lines: [
      'Find what could break or leak in this change before it ships.',
      'Read the change and everything that calls it.',
      'Skip style opinions. Say so when you are not certain.',
      'Security first, then correctness, then clarity.',
      'For each problem, give the exact input that causes it.',
    ],
  },
  {
    task: 'Write tests',
    lines: [
      'Cover the rules that decide who can join a private room.',
      'Read the access rules and the tests that already exist.',
      'Test behaviour, not how the code is written inside.',
      'List the cases for me first, then write them.',
      'Break one rule on purpose and show the tests catch it.',
    ],
  },
];
