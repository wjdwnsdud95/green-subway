import { useDispatch, useSelector } from 'react-redux';
import './SubwayStationList.css';
import { useEffect, useState } from 'react';
import { subwayStationIndex } from '../../store/thunks/subwayStationListThunk.js';
import { useNavigate } from 'react-router-dom';
import SubwayStationSearchbar from '../station/SubwayStationSearchbar.jsx';

function SubwayStationList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const subwayList = useSelector(state => state.subwayStation.subwayList);
  const [filteredList, setFilteredList] = useState([]); // 필터링된 리스트
  const [query, setQuery] = useState(""); // 검색어 상태

  // 지하철역 데이터 로드
  useEffect(() => {
    dispatch(subwayStationIndex());
  }, [dispatch]);

  // subwayList가 갱신될 때 초기값 셋팅
  useEffect(() => {
    setFilteredList(subwayList);
  }, [subwayList]);

  // 검색어(query)에 따라 필터링 수행
  useEffect(() => {
    if (!query.trim()) {
      setFilteredList(subwayList);
    }
    else {
      const lowerQuery = query.trim().toLowerCase(); // 검색어
      const queryParts = lowerQuery.split(/\s+/); // 공백 기준으로 나눔

      const result = subwayList.filter(item => {
        // 역 이름이나 호선 번호가 검색어에 포함될 경우 통과
        const stationName = item.LINE_NUM.replace(/^0+/, '').toLowerCase(); // 호선 번호
        const lineNum = item.STATION_NM.toLowerCase(); // 역 이름

        // 검색어의 모든 부분이 lineNum 또는 stationName에 포함되어야 통과
        return queryParts.every(q =>
          lineNum.includes(q) || stationName.includes(q)
        );
      }
      );
      setFilteredList(result);
    }
  }, [query, subwayList]);

  return (
    <>
      <div className="SubwayStationList-title">
        <h1>지하철역 리스트</h1>
      </div>

      {/* 검색 창 */}
      <div className="SubwayStationList-searchbar">
        {/* 검색 상태를 props로 전달 */}
        <SubwayStationSearchbar query={query} setQuery={setQuery} />
      </div>

      {/* 검색 결과 출력 */}
      <div className="SubwayStationList">
        {
          filteredList.length == 0 ? (
            <p className="SubwayStationList-empty">검색 결과가 없습니다.</p>
          ) : (
            
            filteredList.map(item => {
              return(
                <div className="SubwayStationList-item" key={item.STATION_CD} onClick={() => { navigate(`/stations/${item.STATION_CD}`) }}>
                  <div className="SubwayStationList-listCircle">
                    <img src="/mainnavsubway.png" alt="지하철 사진" />
                  </div>
                  <p>{`${item.LINE_NUM.replace(/^0+/,'')} ${item.STATION_NM}`}</p>
                </div>
              );
            })
          )
        }
      </div>
    </>
  )
}

export default SubwayStationList;