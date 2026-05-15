export interface MBTITypeData {
  type: string;
  title: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  communicationStyle: string[];
  workPreferences: string[];
  careers: {
    title: string;
    description: string;
    skills: string[];
  }[];
  workEnvironments: string[];
  learningStyle: string[];
}

export const mbtiData: Record<string, MBTITypeData> = {
  INTJ: {
    type: 'INTJ',
    title: 'The Architect',
    description: 'Strategic, analytical, and independent thinkers who are driven by their vision and insights. INTJs are natural problem-solvers who excel at developing innovative solutions to complex challenges.',
    strengths: [
      'Strategic thinking and long-term planning',
      'Independent and self-motivated',
      'Strong analytical and problem-solving skills',
      'Innovative and creative with ideas',
      'Decisive and confident in decisions'
    ],
    weaknesses: [
      'May appear overly critical or dismissive',
      'Difficulty expressing emotions',
      'Can be perfectionistic',
      'May overlook practical details',
      'Sometimes impatient with inefficiency'
    ],
    communicationStyle: [
      'Direct and to the point',
      'Prefers logical arguments over emotional appeals',
      'Values intellectual discussions',
      'May come across as blunt'
    ],
    workPreferences: [
      'Autonomy and independence',
      'Intellectually challenging work',
      'Opportunities for innovation',
      'Minimal bureaucracy and politics'
    ],
    careers: [
      {
        title: 'Software Architect',
        description: 'Design complex software systems and lead technical strategy',
        skills: ['System design', 'Technical leadership', 'Problem-solving']
      },
      {
        title: 'Strategic Consultant',
        description: 'Develop business strategies and solve organizational challenges',
        skills: ['Strategic thinking', 'Analysis', 'Problem-solving']
      },
      {
        title: 'Research Scientist',
        description: 'Conduct research and develop innovative solutions in scientific fields',
        skills: ['Research', 'Analysis', 'Innovation']
      }
    ],
    workEnvironments: [
      'Quiet, focused workspaces',
      'Minimal interruptions',
      'Intellectually stimulating colleagues',
      'Opportunities for deep work'
    ],
    learningStyle: [
      'Self-directed learning',
      'Theoretical frameworks',
      'Complex problem-solving',
      'Reading and research'
    ]
  },
  INTP: {
    type: 'INTP',
    title: 'The Logician',
    description: 'Innovative inventors with an unquenchable thirst for knowledge. INTPs are analytical and theoretical, always seeking to understand the underlying principles of the world around them.',
    strengths: [
      'Exceptional analytical thinking',
      'Creative problem-solving',
      'Objective and logical',
      'Open-minded and curious',
      'Strong intellectual capabilities'
    ],
    weaknesses: [
      'May overthink and procrastinate',
      'Difficulty with practical tasks',
      'Can be insensitive to emotions',
      'May appear detached',
      'Sometimes impractical'
    ],
    communicationStyle: [
      'Precise and technical',
      'Enjoys intellectual debates',
      'May use complex terminology',
      'Values accuracy over diplomacy'
    ],
    workPreferences: [
      'Flexible work environment',
      'Intellectual challenges',
      'Freedom to explore ideas',
      'Minimal routine tasks'
    ],
    careers: [
      {
        title: 'Data Scientist',
        description: 'Analyze complex data and develop predictive models',
        skills: ['Analysis', 'Programming', 'Statistics']
      },
      {
        title: 'Software Developer',
        description: 'Create innovative software solutions and applications',
        skills: ['Programming', 'Problem-solving', 'Logic']
      },
      {
        title: 'Mathematician',
        description: 'Research mathematical theories and solve complex problems',
        skills: ['Mathematics', 'Abstract thinking', 'Research']
      }
    ],
    workEnvironments: [
      'Flexible schedules',
      'Quiet spaces for thinking',
      'Intellectually curious colleagues',
      'Freedom to experiment'
    ],
    learningStyle: [
      'Theoretical exploration',
      'Independent study',
      'Conceptual understanding',
      'Hands-on experimentation'
    ]
  },
  ENTJ: {
    type: 'ENTJ',
    title: 'The Commander',
    description: 'Bold, imaginative, and strong-willed leaders who find a way or make one. ENTJs are natural-born leaders who excel at organizing people and resources to achieve their vision.',
    strengths: [
      'Strong leadership abilities',
      'Strategic and visionary thinking',
      'Decisive and confident',
      'Excellent at organizing and planning',
      'Charismatic and persuasive'
    ],
    weaknesses: [
      'Can be domineering',
      'May dismiss emotions',
      'Impatient with inefficiency',
      'Can be overly critical',
      'May struggle with work-life balance'
    ],
    communicationStyle: [
      'Direct and assertive',
      'Goal-oriented communication',
      'Persuasive and commanding',
      'Values efficiency in conversations'
    ],
    workPreferences: [
      'Leadership positions',
      'Strategic planning opportunities',
      'Challenging goals',
      'Fast-paced environments'
    ],
    careers: [
      {
        title: 'CEO / Executive',
        description: 'Lead organizations and set strategic direction',
        skills: ['Leadership', 'Strategy', 'Decision-making']
      },
      {
        title: 'Management Consultant',
        description: 'Advise businesses on strategy and organizational improvement',
        skills: ['Strategic thinking', 'Analysis', 'Communication']
      },
      {
        title: 'Entrepreneur',
        description: 'Build and scale innovative businesses',
        skills: ['Vision', 'Leadership', 'Risk-taking']
      }
    ],
    workEnvironments: [
      'Leadership roles',
      'Competitive settings',
      'High-achieving teams',
      'Results-oriented culture'
    ],
    learningStyle: [
      'Goal-oriented learning',
      'Leadership development',
      'Case studies',
      'Strategic frameworks'
    ]
  },
  ENTP: {
    type: 'ENTP',
    title: 'The Debater',
    description: 'Smart and curious thinkers who cannot resist an intellectual challenge. ENTPs are innovative problem-solvers who enjoy exploring new ideas and possibilities.',
    strengths: [
      'Quick-thinking and witty',
      'Excellent at brainstorming',
      'Adaptable and resourceful',
      'Enthusiastic and energetic',
      'Strong debating skills'
    ],
    weaknesses: [
      'May argue for argument\'s sake',
      'Can be insensitive',
      'Difficulty with follow-through',
      'May overlook details',
      'Sometimes inconsistent'
    ],
    communicationStyle: [
      'Engaging and charismatic',
      'Enjoys intellectual sparring',
      'Persuasive and witty',
      'May play devil\'s advocate'
    ],
    workPreferences: [
      'Variety and novelty',
      'Intellectual challenges',
      'Collaborative brainstorming',
      'Minimal routine'
    ],
    careers: [
      {
        title: 'Product Manager',
        description: 'Drive product innovation and strategy',
        skills: ['Innovation', 'Communication', 'Strategy']
      },
      {
        title: 'Marketing Strategist',
        description: 'Develop creative marketing campaigns and strategies',
        skills: ['Creativity', 'Analysis', 'Communication']
      },
      {
        title: 'Innovation Consultant',
        description: 'Help organizations develop innovative solutions',
        skills: ['Creative thinking', 'Problem-solving', 'Communication']
      }
    ],
    workEnvironments: [
      'Dynamic and changing',
      'Collaborative spaces',
      'Innovation-focused',
      'Flexible schedules'
    ],
    learningStyle: [
      'Interactive discussions',
      'Exploration and experimentation',
      'Variety of topics',
      'Debate and challenge'
    ]
  },
  INFJ: {
    type: 'INFJ',
    title: 'The Advocate',
    description: 'Quiet and mystical, yet very inspiring and tireless idealists. INFJs are compassionate visionaries who seek to help others and make a positive impact on the world.',
    strengths: [
      'Deep insight into people',
      'Strong values and integrity',
      'Creative and visionary',
      'Empathetic and caring',
      'Excellent at understanding others'
    ],
    weaknesses: [
      'Overly sensitive to criticism',
      'May burnout from helping others',
      'Perfectionistic tendencies',
      'Can be overly private',
      'May struggle with conflict'
    ],
    communicationStyle: [
      'Thoughtful and considerate',
      'Deep, meaningful conversations',
      'Empathetic listening',
      'Values authenticity'
    ],
    workPreferences: [
      'Meaningful, purpose-driven work',
      'Helping others',
      'Creative expression',
      'Harmonious environment'
    ],
    careers: [
      {
        title: 'Counselor / Therapist',
        description: 'Help individuals overcome challenges and grow',
        skills: ['Empathy', 'Listening', 'Insight']
      },
      {
        title: 'User Experience Designer',
        description: 'Create meaningful and intuitive user experiences',
        skills: ['Empathy', 'Creativity', 'Design thinking']
      },
      {
        title: 'Nonprofit Director',
        description: 'Lead organizations focused on social impact',
        skills: ['Vision', 'Leadership', 'Compassion']
      }
    ],
    workEnvironments: [
      'Values-driven organizations',
      'Collaborative but private spaces',
      'Supportive colleagues',
      'Opportunities for impact'
    ],
    learningStyle: [
      'Deep reflection',
      'Personal connection to material',
      'Mentorship',
      'Applied learning'
    ]
  },
  INFP: {
    type: 'INFP',
    title: 'The Mediator',
    description: 'Poetic, kind, and altruistic people, always eager to help a good cause. INFPs are idealistic and creative individuals driven by their values and desire to make the world better.',
    strengths: [
      'Creative and imaginative',
      'Strong personal values',
      'Open-minded and flexible',
      'Passionate and dedicated',
      'Empathetic and caring'
    ],
    weaknesses: [
      'Overly idealistic',
      'May take things personally',
      'Difficulty with criticism',
      'Can be impractical',
      'May struggle with decisions'
    ],
    communicationStyle: [
      'Gentle and considerate',
      'Values authenticity',
      'Creative expression',
      'Avoids conflict'
    ],
    workPreferences: [
      'Creative freedom',
      'Alignment with values',
      'Helping others',
      'Flexible environment'
    ],
    careers: [
      {
        title: 'Writer / Author',
        description: 'Create meaningful stories and content',
        skills: ['Writing', 'Creativity', 'Expression']
      },
      {
        title: 'Graphic Designer',
        description: 'Design visually compelling and meaningful work',
        skills: ['Creativity', 'Design', 'Visual communication']
      },
      {
        title: 'Social Worker',
        description: 'Support individuals and communities in need',
        skills: ['Empathy', 'Advocacy', 'Support']
      }
    ],
    workEnvironments: [
      'Creative and expressive',
      'Values-aligned organizations',
      'Quiet workspaces',
      'Flexible schedules'
    ],
    learningStyle: [
      'Personal relevance',
      'Creative projects',
      'Self-paced learning',
      'Reflection and introspection'
    ]
  },
  ENFJ: {
    type: 'ENFJ',
    title: 'The Protagonist',
    description: 'Charismatic and inspiring leaders who are able to mesmerize their listeners. ENFJs are natural motivators who bring out the best in others and create positive change.',
    strengths: [
      'Charismatic and inspiring',
      'Excellent communicators',
      'Natural leaders',
      'Empathetic and caring',
      'Organized and reliable'
    ],
    weaknesses: [
      'May be overly idealistic',
      'Can neglect own needs',
      'Overly sensitive to criticism',
      'May struggle with difficult decisions',
      'Can be manipulative unintentionally'
    ],
    communicationStyle: [
      'Warm and engaging',
      'Persuasive and motivating',
      'Active listening',
      'Encouraging and supportive'
    ],
    workPreferences: [
      'People-oriented roles',
      'Leadership opportunities',
      'Collaborative environments',
      'Making positive impact'
    ],
    careers: [
      {
        title: 'HR Director',
        description: 'Lead people strategy and organizational culture',
        skills: ['Leadership', 'People development', 'Communication']
      },
      {
        title: 'Teacher / Professor',
        description: 'Educate and inspire students',
        skills: ['Teaching', 'Communication', 'Mentorship']
      },
      {
        title: 'Public Relations Manager',
        description: 'Manage communications and public image',
        skills: ['Communication', 'Relationship building', 'Strategy']
      }
    ],
    workEnvironments: [
      'Team-oriented',
      'People-focused culture',
      'Opportunities to lead',
      'Positive atmosphere'
    ],
    learningStyle: [
      'Group discussions',
      'Mentorship',
      'Collaborative projects',
      'Real-world applications'
    ]
  },
  ENFP: {
    type: 'ENFP',
    title: 'The Campaigner',
    description: 'Enthusiastic, creative, and sociable free spirits who can always find a reason to smile. ENFPs are energetic individuals who inspire others with their optimism and creativity.',
    strengths: [
      'Enthusiastic and energetic',
      'Creative and imaginative',
      'Excellent people skills',
      'Flexible and spontaneous',
      'Strong communication abilities'
    ],
    weaknesses: [
      'Can be unfocused',
      'Difficulty with routine',
      'Overly optimistic',
      'May overthink decisions',
      'Sometimes disorganized'
    ],
    communicationStyle: [
      'Energetic and expressive',
      'Enthusiastic storyteller',
      'Warm and friendly',
      'Enjoys brainstorming'
    ],
    workPreferences: [
      'Variety and creativity',
      'Collaborative work',
      'People interaction',
      'Flexible schedules'
    ],
    careers: [
      {
        title: 'Creative Director',
        description: 'Lead creative teams and develop innovative campaigns',
        skills: ['Creativity', 'Leadership', 'Communication']
      },
      {
        title: 'Event Planner',
        description: 'Design and execute memorable events',
        skills: ['Organization', 'Creativity', 'People skills']
      },
      {
        title: 'Brand Strategist',
        description: 'Develop compelling brand stories and strategies',
        skills: ['Creativity', 'Strategy', 'Communication']
      }
    ],
    workEnvironments: [
      'Creative and dynamic',
      'Social and collaborative',
      'Flexible and informal',
      'Innovation-focused'
    ],
    learningStyle: [
      'Interactive and engaging',
      'Creative projects',
      'Group work',
      'Hands-on experience'
    ]
  },
  ISTJ: {
    type: 'ISTJ',
    title: 'The Logistician',
    description: 'Practical and fact-minded individuals whose reliability cannot be doubted. ISTJs are responsible and organized, taking pride in their integrity and dedication to duty.',
    strengths: [
      'Highly organized and responsible',
      'Detail-oriented and thorough',
      'Reliable and dependable',
      'Strong work ethic',
      'Practical and realistic'
    ],
    weaknesses: [
      'Can be inflexible',
      'May resist change',
      'Sometimes insensitive',
      'May overlook the big picture',
      'Can be too by-the-book'
    ],
    communicationStyle: [
      'Clear and direct',
      'Fact-based',
      'Prefers written communication',
      'Gets to the point'
    ],
    workPreferences: [
      'Clear expectations',
      'Structured environment',
      'Established procedures',
      'Stability and consistency'
    ],
    careers: [
      {
        title: 'Accountant',
        description: 'Manage financial records and ensure accuracy',
        skills: ['Attention to detail', 'Analysis', 'Organization']
      },
      {
        title: 'Project Manager',
        description: 'Plan and execute projects with precision',
        skills: ['Organization', 'Planning', 'Reliability']
      },
      {
        title: 'Quality Assurance Specialist',
        description: 'Ensure products and processes meet standards',
        skills: ['Detail orientation', 'Analysis', 'Systematic thinking']
      }
    ],
    workEnvironments: [
      'Structured and organized',
      'Clear hierarchies',
      'Predictable routines',
      'Professional atmosphere'
    ],
    learningStyle: [
      'Step-by-step instruction',
      'Practical application',
      'Structured curriculum',
      'Proven methods'
    ]
  },
  ISFJ: {
    type: 'ISFJ',
    title: 'The Defender',
    description: 'Very dedicated and warm protectors, always ready to defend their loved ones. ISFJs are caring individuals who take pride in supporting others and maintaining harmony.',
    strengths: [
      'Supportive and caring',
      'Reliable and responsible',
      'Excellent memory for details',
      'Hard-working and dedicated',
      'Patient and loyal'
    ],
    weaknesses: [
      'May neglect own needs',
      'Reluctant to change',
      'Difficulty saying no',
      'Can be too humble',
      'May take things personally'
    ],
    communicationStyle: [
      'Warm and considerate',
      'Supportive and encouraging',
      'Prefers one-on-one',
      'Attentive listener'
    ],
    workPreferences: [
      'Helping others',
      'Stable environment',
      'Clear expectations',
      'Appreciation for work'
    ],
    careers: [
      {
        title: 'Nurse / Healthcare Professional',
        description: 'Provide compassionate care to patients',
        skills: ['Caring', 'Attention to detail', 'Reliability']
      },
      {
        title: 'Administrative Assistant',
        description: 'Support team members and manage operations',
        skills: ['Organization', 'Support', 'Detail orientation']
      },
      {
        title: 'Elementary Teacher',
        description: 'Nurture and educate young students',
        skills: ['Patience', 'Caring', 'Organization']
      }
    ],
    workEnvironments: [
      'Supportive and harmonious',
      'Clear structure',
      'Appreciation culture',
      'Stable and predictable'
    ],
    learningStyle: [
      'Hands-on practice',
      'Clear instructions',
      'Supportive environment',
      'Real-world examples'
    ]
  },
  ESTJ: {
    type: 'ESTJ',
    title: 'The Executive',
    description: 'Excellent administrators, unsurpassed at managing things or people. ESTJs are organized leaders who value tradition, order, and standards.',
    strengths: [
      'Strong leadership skills',
      'Organized and efficient',
      'Direct and honest',
      'Dedicated and loyal',
      'Creates order from chaos'
    ],
    weaknesses: [
      'Can be inflexible',
      'May be judgmental',
      'Difficulty with emotions',
      'Sometimes too focused on rules',
      'Can be bossy'
    ],
    communicationStyle: [
      'Direct and assertive',
      'Clear expectations',
      'Prefers face-to-face',
      'Results-oriented'
    ],
    workPreferences: [
      'Leadership roles',
      'Clear structure',
      'Predictable environment',
      'Tangible results'
    ],
    careers: [
      {
        title: 'Operations Manager',
        description: 'Oversee business operations and efficiency',
        skills: ['Leadership', 'Organization', 'Efficiency']
      },
      {
        title: 'Financial Officer',
        description: 'Manage financial operations and compliance',
        skills: ['Analysis', 'Leadership', 'Responsibility']
      },
      {
        title: 'Military Officer',
        description: 'Lead teams with discipline and structure',
        skills: ['Leadership', 'Decision-making', 'Organization']
      }
    ],
    workEnvironments: [
      'Structured and hierarchical',
      'Results-driven',
      'Clear policies',
      'Traditional settings'
    ],
    learningStyle: [
      'Structured curriculum',
      'Practical application',
      'Clear objectives',
      'Proven methods'
    ]
  },
  ESFJ: {
    type: 'ESFJ',
    title: 'The Consul',
    description: 'Extraordinarily caring, social, and popular people, always eager to help. ESFJs are warm-hearted individuals who thrive on bringing people together and creating harmony.',
    strengths: [
      'Strong people skills',
      'Warm and caring',
      'Organized and practical',
      'Loyal and supportive',
      'Excellent at building relationships'
    ],
    weaknesses: [
      'Overly concerned with social status',
      'Difficulty with change',
      'May be too selfless',
      'Needs approval from others',
      'Can be controlling'
    ],
    communicationStyle: [
      'Warm and engaging',
      'Supportive and encouraging',
      'Enjoys social interaction',
      'Attentive to others'
    ],
    workPreferences: [
      'Team-oriented work',
      'Helping others',
      'Social interaction',
      'Structured environment'
    ],
    careers: [
      {
        title: 'Event Coordinator',
        description: 'Organize and execute successful events',
        skills: ['Organization', 'People skills', 'Planning']
      },
      {
        title: 'Customer Success Manager',
        description: 'Build relationships and ensure client satisfaction',
        skills: ['Relationship building', 'Communication', 'Support']
      },
      {
        title: 'School Administrator',
        description: 'Manage educational programs and support staff',
        skills: ['Organization', 'Leadership', 'Support']
      }
    ],
    workEnvironments: [
      'Social and friendly',
      'Team-oriented',
      'Appreciative culture',
      'Structured routines'
    ],
    learningStyle: [
      'Group activities',
      'Hands-on practice',
      'Social learning',
      'Structured lessons'
    ]
  },
  ISTP: {
    type: 'ISTP',
    title: 'The Virtuoso',
    description: 'Bold and practical experimenters, masters of all kinds of tools. ISTPs are analytical problem-solvers who excel at understanding how things work.',
    strengths: [
      'Excellent problem-solving',
      'Practical and hands-on',
      'Adaptable and flexible',
      'Calm under pressure',
      'Independent and self-reliant'
    ],
    weaknesses: [
      'May be insensitive',
      'Difficulty with commitment',
      'Can be too private',
      'Risk-taking behavior',
      'May appear aloof'
    ],
    communicationStyle: [
      'Brief and to-the-point',
      'Practical focus',
      'Actions over words',
      'Reserved demeanor'
    ],
    workPreferences: [
      'Hands-on work',
      'Flexibility and autonomy',
      'Problem-solving',
      'Practical applications'
    ],
    careers: [
      {
        title: 'Mechanical Engineer',
        description: 'Design and build mechanical systems',
        skills: ['Technical skills', 'Problem-solving', 'Hands-on work']
      },
      {
        title: 'Software Developer',
        description: 'Build practical software solutions',
        skills: ['Programming', 'Logic', 'Problem-solving']
      },
      {
        title: 'Pilot',
        description: 'Operate aircraft with precision and skill',
        skills: ['Technical ability', 'Calm under pressure', 'Adaptability']
      }
    ],
    workEnvironments: [
      'Hands-on and practical',
      'Flexible schedules',
      'Independent work',
      'Action-oriented'
    ],
    learningStyle: [
      'Hands-on practice',
      'Trial and error',
      'Independent exploration',
      'Practical application'
    ]
  },
  ISFP: {
    type: 'ISFP',
    title: 'The Adventurer',
    description: 'Flexible and charming artists, always ready to explore and experience something new. ISFPs are creative individuals who live in the moment and express themselves through art.',
    strengths: [
      'Creative and artistic',
      'Sensitive and caring',
      'Flexible and spontaneous',
      'Passionate and curious',
      'Present-focused'
    ],
    weaknesses: [
      'Overly competitive',
      'Difficulty with planning',
      'Can be unpredictable',
      'May avoid conflict',
      'Sometimes too independent'
    ],
    communicationStyle: [
      'Gentle and supportive',
      'Expressive through art',
      'Prefers showing over telling',
      'Values authenticity'
    ],
    workPreferences: [
      'Creative freedom',
      'Aesthetic environments',
      'Hands-on work',
      'Flexible schedules'
    ],
    careers: [
      {
        title: 'Artist / Illustrator',
        description: 'Create visual art and express creativity',
        skills: ['Creativity', 'Artistic ability', 'Expression']
      },
      {
        title: 'Interior Designer',
        description: 'Design beautiful and functional spaces',
        skills: ['Aesthetic sense', 'Creativity', 'Practical design']
      },
      {
        title: 'Chef',
        description: 'Create culinary experiences through food',
        skills: ['Creativity', 'Hands-on work', 'Sensory awareness']
      }
    ],
    workEnvironments: [
      'Creative and aesthetic',
      'Flexible and relaxed',
      'Hands-on focused',
      'Supportive culture'
    ],
    learningStyle: [
      'Hands-on experience',
      'Visual and artistic',
      'Self-paced',
      'Creative projects'
    ]
  },
  ESTP: {
    type: 'ESTP',
    title: 'The Entrepreneur',
    description: 'Smart, energetic, and very perceptive people who truly enjoy living on the edge. ESTPs are action-oriented individuals who excel in fast-paced, dynamic environments.',
    strengths: [
      'Bold and action-oriented',
      'Pragmatic and realistic',
      'Perceptive and observant',
      'Sociable and fun',
      'Adaptable and resourceful'
    ],
    weaknesses: [
      'Impatient and impulsive',
      'Risk-taking behavior',
      'May miss the big picture',
      'Difficulty with commitment',
      'Can be insensitive'
    ],
    communicationStyle: [
      'Direct and energetic',
      'Humorous and engaging',
      'Action-focused',
      'Persuasive'
    ],
    workPreferences: [
      'Fast-paced environments',
      'Hands-on work',
      'Social interaction',
      'Variety and excitement'
    ],
    careers: [
      {
        title: 'Sales Manager',
        description: 'Drive sales and build client relationships',
        skills: ['Persuasion', 'Networking', 'Adaptability']
      },
      {
        title: 'Paramedic',
        description: 'Provide emergency medical care',
        skills: ['Quick thinking', 'Action under pressure', 'Practical skills']
      },
      {
        title: 'Real Estate Agent',
        description: 'Help clients buy and sell properties',
        skills: ['Networking', 'Persuasion', 'People skills']
      }
    ],
    workEnvironments: [
      'Dynamic and fast-paced',
      'Social and energetic',
      'Action-oriented',
      'Flexible structure'
    ],
    learningStyle: [
      'Hands-on practice',
      'Real-world application',
      'Interactive learning',
      'Learning by doing'
    ]
  },
  ESFP: {
    type: 'ESFP',
    title: 'The Entertainer',
    description: 'Spontaneous, energetic, and enthusiastic people – life is never boring around them. ESFPs are fun-loving individuals who bring joy and excitement to any situation.',
    strengths: [
      'Enthusiastic and fun-loving',
      'Excellent people skills',
      'Practical and resourceful',
      'Observant and perceptive',
      'Great at bringing people together'
    ],
    weaknesses: [
      'Easily bored',
      'Difficulty with long-term planning',
      'Can be overly sensitive',
      'May avoid conflict',
      'Sometimes unfocused'
    ],
    communicationStyle: [
      'Warm and engaging',
      'Entertaining and humorous',
      'Expressive and animated',
      'Enjoys storytelling'
    ],
    workPreferences: [
      'Social interaction',
      'Variety and excitement',
      'Creative expression',
      'Hands-on work'
    ],
    careers: [
      {
        title: 'Event Planner',
        description: 'Create memorable experiences and events',
        skills: ['Creativity', 'Organization', 'People skills']
      },
      {
        title: 'Performer / Entertainer',
        description: 'Engage and entertain audiences',
        skills: ['Performance', 'Charisma', 'Creativity']
      },
      {
        title: 'Marketing Coordinator',
        description: 'Develop engaging marketing campaigns',
        skills: ['Creativity', 'Communication', 'People skills']
      }
    ],
    workEnvironments: [
      'Social and lively',
      'Creative and expressive',
      'Team-oriented',
      'Dynamic atmosphere'
    ],
    learningStyle: [
      'Hands-on activities',
      'Group learning',
      'Real-world examples',
      'Interactive experiences'
    ]
  }
};

// Get MBTI data or return default for unknown types
export function getMBTIData(type: string): MBTITypeData {
  return mbtiData[type] || {
    type: type,
    title: 'The Unique',
    description: 'A unique combination of personality traits that makes you who you are.',
    strengths: ['Analytical thinking', 'Creative problem-solving', 'Adaptability'],
    weaknesses: ['May struggle with work-life balance', 'Can be perfectionistic'],
    communicationStyle: ['Direct and honest', 'Values clarity'],
    workPreferences: ['Challenging work', 'Growth opportunities'],
    careers: [
      {
        title: 'Professional',
        description: 'Apply your unique skills in various fields',
        skills: ['Adaptability', 'Problem-solving', 'Communication']
      }
    ],
    workEnvironments: ['Supportive culture', 'Growth opportunities'],
    learningStyle: ['Self-directed learning', 'Practical application']
  };
}
