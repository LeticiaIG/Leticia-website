/* Order and size of the projects on the home page.
   Saved from the site itself: footer → "reorder projects" (on localhost).
   PROJECT_ORDER  — the order under "all"; projects that are not listed come after these.
                    It is by date, newest first (Chaal opens the page); the ones
                    without a year are at the end.
   PROJECT_FULL   — projects shown full width.
   CATEGORY_ORDER — the order inside each tab, if it should differ from "all";
                    left empty, a tab follows the same order as "all". */

const PROJECT_ORDER = [
  "Chaal",
  // 2026
  "A civic simulation platform for San Francisco",
  "The Fly on the Elevator: Situated Agents for Social Connection",
  "What If One Agent Lived in Several Bodies?",
  "Can Robots Be Good Neighbors?",
  "The Same Street, Through Different Eyes",
  "Generative Agents for Deliberation",
  "Urban Simulacra: Personal Agents That Walk the City",
  "Ask the City",
  // 2025
  "The Community Carbon Impact",
  "What If Technology Were Built Into What We Wear?",
  "Tools for Consensus",
  "Canopy Competition — MITxMAF Ghaf Woods Development, Dubai",
  "Collecting Community-Based Data for Informal Settlements",
  "Generative Experiences: LLM Agent-Based Modeling and Citizen Narratives to Rehearse Urban Futures",
  // 2024
  "Safe Cities: Modeling Urban Mobility and Perceived Safety through Agent-Based Simulations",
  "Urban Performance Model",
  // 2023
  "Immersive Scope: A Conversational Framework for Collaborative Design",
  "How Do We Use Physical Things to Transmit Data Over Long Distances?",
  // 2022
  "What If Our Hair Could Sense and Transmit Data?",
  "AI Matching for Fashion Brands and Creators",
  // 2021
  "Cloud 9: Carbon Capture Infrastructure That Produces Public Spaces",
  // 2020
  "Toward a Better Madrid Nuevo Norte",
  // 2019
  "Moving Spaces: Autonomous Mobility",
  // 2016–2018
  "ICT Tools for Planning: Pradolongo Park",
  // 2017
  "Virtual Ecosystems",
  // 2015
  "Affordable Housing for Displaced Communities",
  // no year yet
  "Social Sensing for Safe Urban Mobility",
  "Infrastructure Hubs for Informal Settlements",
  "Hyper-LOCAL Solutions to GLOBAL Challenges",
  "Decentralized Infrastructure for Urbanizing Communities",
  "San Francisco Lab (in development)"
];

const PROJECT_FULL = [
  "Moving Spaces: Autonomous Mobility"
];

const CATEGORY_ORDER = {
  "Cities": [],
  "Design": []
};
