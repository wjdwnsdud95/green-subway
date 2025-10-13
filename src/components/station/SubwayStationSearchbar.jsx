import './SubwayStationSearchbar.css';

function SearchBar({ query, setQuery }) {

  return (
    <div className = "subway-searchbar_input">
      <input
        type = "text"
        value = {query}
        onChange = {(e) => setQuery(e.target.value)}
        placeholder = "역 이름 및 호선을 입력하세요.(1 ~ 9호선)"
        className="subway-searchbar__input"
      />
    </div>
  )
}

export default SearchBar;