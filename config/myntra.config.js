const myntraConfig = {
  baseUrl: process.env.MYNTRA_BASE_URL || 'https://www.myntra.com/',
  searchTerm: process.env.MYNTRA_SEARCH_TERM || 'shirt',
  sortSearchTerm: process.env.MYNTRA_SORT_SEARCH_TERM || 'kurta sets',
  suggestionSearchTerm: process.env.MYNTRA_SUGGESTION_SEARCH_TERM || 'kurta',
};

module.exports = { myntraConfig };
