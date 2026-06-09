const generateFromGemini =
require("../services/geminiService");

const generateFromOllama =
require("../services/ollamaService");

const buildSalesPrompt =
  require("../prompts/salesPrompt");

const retrieveIndustryContext =
  require("../utils/contextRetriever");

exports.generateReport = async (req, res) => {

  try {

    const {
      company,
      industry,
      challenge
    } = req.body;

    const industryContext =
      retrieveIndustryContext(
        industry
      );

    const prompt =
      buildSalesPrompt(
        company,
        industry,
        challenge,
        industryContext
      );
    const report =
      await generateFromOllama(prompt);

    res.json({
      success: true,
      report
    });

  }

  catch (error) {

    res.status(500).json({
      success: false,
      error: error.message
    });

  }

};