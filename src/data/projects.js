// src/data/projects.js
import foto1 from '../assets/cv.jpg';
import foto2 from '../assets/retail.jpg';
import foto3 from '../assets/forecasting.jpg';
import foto4 from '../assets/llm.jpg';

export const PROJECTS = [
  {
    id: 'cv',
    title: 'Computer Vision',
    cover: { type: 'image', src: foto1 },
    technology: ['Python', 'TensorFlow', 'OpenCV'],
    description:
      'Computer vision for retail: product detection/classification on shelf/checkout, facing counting, and price verification via OCR. Trained and deployed across edge/cloud with reproducible pipelines.',
  },
  {
    id: 'segmentation',
    title: 'Customer Segmentation',
    cover: { type: 'image', src: foto2 },
    technology: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    description:
      'Customer demographics & behavior enrichment (age, area, average ticket), RFM + clustering to define personas, propensity scoring, and activation rules for campaigns. Dashboards with LTV, churn, and purchase frequency KPIs.',
  },
  {
    id: 'forecast',
    title: 'Retail Forecasting',
    cover: { type: 'image', src: foto3 },
    technology: ['Python', 'Spark', 'MLflow'],
    description:
      'Demand forecasting per store–SKU and optimal staffing calculation. PySpark pipelines, MLflow tracking, and hybrid models (ARIMA/Prophet/GBM) to plan inventory and labor.',
  },
  {
    id: 'llm',
    title: 'LLM Applications',
    cover: { type: 'image', src: foto4 },
    technology: ['Python', 'LangChain', 'OpenAI API'],
    description:
      'Commercial assistant over catalogs and policies: product Q&A, availability/compatibility, guided selling with cross/upsell, lead capture (form/chat) with CRM integration (HubSpot/Salesforce), quotes and follow-ups. RAG for verifiable answers, guardrails, and cost/telemetry monitoring.',
  },
];

export const getProjectById = (id) => PROJECTS.find(p => p.id === id);
