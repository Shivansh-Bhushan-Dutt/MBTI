export interface Question {
  id: number;
  text: string;
  dimension: 'EI' | 'SN' | 'TF' | 'JP';
  options: {
    text: string;
    value: 1 | 2 | 3 | 4 | 5; // 1-2 = first letter, 3 = neutral, 4-5 = second letter
  }[];
}

export const questions: Question[] = [
  // E/I Questions (Extraversion vs Introversion)
  {
    id: 1,
    text: "At a party, you would rather:",
    dimension: "EI",
    options: [
      { text: "Interact with many people, including strangers", value: 1 },
      { text: "Interact with a few close friends", value: 5 }
    ]
  },
  {
    id: 2,
    text: "After a long day, you feel recharged by:",
    dimension: "EI",
    options: [
      { text: "Spending time with friends and socializing", value: 1 },
      { text: "Having some quiet time alone", value: 5 }
    ]
  },
  {
    id: 3,
    text: "When working on a project, you prefer to:",
    dimension: "EI",
    options: [
      { text: "Brainstorm and collaborate with others", value: 1 },
      { text: "Work independently and think things through alone", value: 5 }
    ]
  },
  {
    id: 4,
    text: "You tend to be:",
    dimension: "EI",
    options: [
      { text: "Easy to get to know and outgoing", value: 1 },
      { text: "Reserved and private until you know someone well", value: 5 }
    ]
  },
  {
    id: 5,
    text: "In group settings, you usually:",
    dimension: "EI",
    options: [
      { text: "Take the initiative and speak up first", value: 1 },
      { text: "Listen and observe before contributing", value: 5 }
    ]
  },

  // S/N Questions (Sensing vs Intuition)
  {
    id: 6,
    text: "You tend to focus more on:",
    dimension: "SN",
    options: [
      { text: "Concrete facts and specific details", value: 1 },
      { text: "Abstract concepts and the big picture", value: 5 }
    ]
  },
  {
    id: 7,
    text: "When learning something new, you prefer:",
    dimension: "SN",
    options: [
      { text: "Practical, step-by-step instructions", value: 1 },
      { text: "Theoretical explanations and possibilities", value: 5 }
    ]
  },
  {
    id: 8,
    text: "You are more interested in:",
    dimension: "SN",
    options: [
      { text: "What is real and actual", value: 1 },
      { text: "What is possible and potential", value: 5 }
    ]
  },
  {
    id: 9,
    text: "When solving problems, you rely on:",
    dimension: "SN",
    options: [
      { text: "Past experience and proven methods", value: 1 },
      { text: "Imagination and innovative approaches", value: 5 }
    ]
  },
  {
    id: 10,
    text: "You would describe yourself as more:",
    dimension: "SN",
    options: [
      { text: "Realistic and down-to-earth", value: 1 },
      { text: "Imaginative and creative", value: 5 }
    ]
  },

  // T/F Questions (Thinking vs Feeling)
  {
    id: 11,
    text: "When making decisions, you prioritize:",
    dimension: "TF",
    options: [
      { text: "Logic and objective analysis", value: 1 },
      { text: "Personal values and impact on people", value: 5 }
    ]
  },
  {
    id: 12,
    text: "You tend to be more:",
    dimension: "TF",
    options: [
      { text: "Firm and straightforward", value: 1 },
      { text: "Gentle and tactful", value: 5 }
    ]
  },
  {
    id: 13,
    text: "When giving feedback, you focus on:",
    dimension: "TF",
    options: [
      { text: "Being accurate and truthful", value: 1 },
      { text: "Being kind and considerate", value: 5 }
    ]
  },
  {
    id: 14,
    text: "You value:",
    dimension: "TF",
    options: [
      { text: "Justice and fairness", value: 1 },
      { text: "Harmony and compassion", value: 5 }
    ]
  },
  {
    id: 15,
    text: "In conflicts, you tend to:",
    dimension: "TF",
    options: [
      { text: "Analyze the situation objectively", value: 1 },
      { text: "Consider everyone's feelings first", value: 5 }
    ]
  },

  // J/P Questions (Judging vs Perceiving)
  {
    id: 16,
    text: "You prefer to:",
    dimension: "JP",
    options: [
      { text: "Have things decided and settled", value: 1 },
      { text: "Keep your options open", value: 5 }
    ]
  },
  {
    id: 17,
    text: "Your workspace is typically:",
    dimension: "JP",
    options: [
      { text: "Organized and structured", value: 1 },
      { text: "Flexible and spontaneous", value: 5 }
    ]
  },
  {
    id: 18,
    text: "You approach deadlines by:",
    dimension: "JP",
    options: [
      { text: "Planning ahead and finishing early", value: 1 },
      { text: "Working best under pressure at the last minute", value: 5 }
    ]
  },
  {
    id: 19,
    text: "You prefer:",
    dimension: "JP",
    options: [
      { text: "Following a schedule and routine", value: 1 },
      { text: "Going with the flow and adapting", value: 5 }
    ]
  },
  {
    id: 20,
    text: "When planning a vacation, you:",
    dimension: "JP",
    options: [
      { text: "Create a detailed itinerary in advance", value: 1 },
      { text: "Leave room for spontaneity and surprises", value: 5 }
    ]
  }
];
