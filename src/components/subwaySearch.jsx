import { useEffect, useState } from "react";
import { subwaystationIndex } from "../store/thunks/subwayThunk.js";
import { useDispatch, useSelector } from "react-redux";

export default function SubwaySearch() {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();

  // slice state 구조 맞춤 (list만 존재)
  const list = useSelector((state) => state.subwaystationSlice.list);

  // 검색어 변경될 때마다 API 호출 (디바운스 적용)
  useEffect(() => {
    if (!search) return;

    const debounceTimer = setTimeout(() => {
      dispatch(subwaystationIndex(search));
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [search, dispatch]);

  return (
    <div>
      <input
        type="text"
        placeholder="역 이름을 입력하세요"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {list && list.length > 0 ? (
          list.map((station, index) => (
            <li key={index}>
              {station.STATION_NM} ({station.LINE_NUM}호선)
            </li>
          ))
        ) : (
          search && <p>검색 결과가 없습니다.</p>
        )}
      </ul>
    </div>
  );
}