const Filters = ({ filters, setFilters, books }) => {
  const countries = [...new Set(books.map((b) => b.country))];
  const languages = [...new Set(books.map((b) => b.language))];

  return (
    <div className="filters">
      <select value={filters.country} onChange={(e) => setFilters({ ...filters, country: e.target.value })}>
        <option value="">All Countries</option>
        {countries.map((c, i) => <option key={i} value={c}>{c}</option>)}
      </select>

      <select value={filters.language} onChange={(e) => setFilters({ ...filters, language: e.target.value })}>
        <option value="">All Languages</option>
        {languages.map((l, i) => <option key={i} value={l}>{l}</option>)}
      </select>

      <select value={filters.pageRange} onChange={(e) => setFilters({ ...filters, pageRange: e.target.value })}>
        <option value="">All Pages</option>
        <option value="1-100">1-100</option>
        <option value="101-200">101-200</option>
        <option value="201-300">201-300</option>
        <option value="301-2000">300+</option>
      </select>

      <select value={filters.century} onChange={(e) => setFilters({ ...filters, century: e.target.value })}>
        <option value="">All Centuries</option>
        <option value="1500-1599">16th Century</option>
        <option value="1600-1699">17th Century</option>
        <option value="1700-1799">18th Century</option>
        <option value="1800-1899">19th Century</option>
        <option value="1900-1999">20th Century</option>
      </select>
    </div>
  );
};

export default Filters;
