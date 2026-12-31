export interface Document {
  id: string;
  title: string;
  type: 'Report' | 'Experience Letter' | 'Recommendation' | 'Presentation' | 'Manual' | 'Certificate';
  category: string;
  company?: string;
  year: string;
  description: string;
  filePath: string;
  size?: string;
  pages?: number;
  verified: boolean;
  highlights?: string[];
  relevance: string;
  skills?: string[];
}

export const documents: Document[] = [
  {
    id: 'bosch-report',
    title: 'Hydraulics Training and Project Work at Bosch Rexroth',
    type: 'Report',
    category: 'Internship Report',
    company: 'Bosch Rexroth',
    year: '2019',
    description: 'Internship report on the hydraulics training and project work during the May-June 2019 engineering traineeship at Bosch Rexroth.',
    filePath: '/documents/bosch-rexroth-hydraulics-training-report-2019.pdf',
    verified: true,
    highlights: [
      'Industrial hydraulics training',
      'Project work during the traineeship',
      'Written as an undergraduate trainee'
    ],
    relevance: 'Hands-on exposure to industrial hydraulics and component manufacturing',
    skills: ['Industrial Hydraulics', 'Technical Writing', 'Manufacturing Processes']
  },
  {
    id: 'accil-report',
    title: 'Steel Coil Processing: Industry Visit Report',
    type: 'Report',
    category: 'Industry Visit Report',
    company: 'Asian Colour Coated Ispat (ACCIL)',
    year: '2019',
    description: 'Industry visit report on a steel coil processing plant: pickling line, cold rolling mill, galvanizing line and colour-coating line.',
    filePath: '/documents/accil-industry-visit-report-2019.pdf',
    verified: true,
    highlights: [
      'Pickling line and cold rolling mill',
      'Aluminium-zinc galvanizing line',
      'Colour-coating line'
    ],
    relevance: 'Shows how continuous steel processing lines are laid out and controlled',
    skills: ['Process Observation', 'Technical Writing', 'Manufacturing Processes']
  },
  {
    id: 'alstom-air-preheater',
    title: 'Air Preheaters: Industry Visit Report',
    type: 'Report',
    category: 'Industry Visit Report',
    company: 'Ljungström (Arvos Group)',
    year: '2018',
    description: 'Industry visit report on how regenerative air preheaters and gas-gas heaters work, written after a visit to the Ljungström facility near Chennai.',
    filePath: '/documents/air-preheater-industry-visit-report-2018.pdf',
    verified: true,
    highlights: [
      'Regenerative air preheater working principle',
      'Gas-gas heaters for flue-gas treatment',
      'Notes from a plant walk-through with a project manager'
    ],
    relevance: 'Early exposure to thermal equipment used in power plants',
    skills: ['Thermal Systems', 'Technical Writing', 'Process Observation']
  }
];

export const getDocumentsByType = (type: string) => {
  if (type === 'All') return documents;
  return documents.filter(doc => doc.type === type);
};

export const getDocumentsByCategory = (category: string) => {
  if (category === 'All') return documents;
  return documents.filter(doc => doc.category === category);
};

export const getFeaturedDocuments = (limit: number = 5) => {
  return documents
    .filter(doc => doc.verified)
    .sort((a, b) => parseInt(b.year) - parseInt(a.year))
    .slice(0, limit);
};
