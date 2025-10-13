import { useParams } from 'react-router-dom';
import './SubwayStationDetail.css';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { setSubwayInfo } from '../../store/slices/subwayStationDetailSlice';
import { subwayStationIndex } from '../../store/thunks/subwayStationListThunk.js';
import { subwayStationDetailIndex } from '../../store/thunks/subwayStationDetailThunk.js';

function SubwayStationDetail() {

  const { stationId } = useParams();
  const dispatch = useDispatch();

  const subwayList = useSelector(state => state.subwayStation.subwayList);
  const subwayInfo = useSelector(state => state.subwayStationDetail.subwayInfo);
  const { realtimeArrivalList, loading, error } = useSelector(state => state.subwayStationDetail);

// 역 리스트 불러오기
  useEffect(() => {
    if (!subwayList?.length) {
      dispatch(subwayStationIndex());
    }
  }, [subwayList?.length, dispatch]);

  // 역 정보 셋팅 + 실시간 도착정보 요청
  useEffect(() => {
    if (!subwayList?.length || !stationId) return;
    const item = subwayList.find(item => item.STATION_CD === stationId);
    if (item) {
      dispatch(setSubwayInfo(item));
      // 실시간 도착 정보도 역 이름으로 요청
      dispatch(subwayStationDetailIndex(item.STATION_NM));
    }
  }, [stationId, subwayList, dispatch]);

  return (
    <>
    <div className="detail-root" style={{ '--bottom-inset': '150px' }}></div>

      { subwayInfo.STATION_NM &&
      <div className="subway-detail__title">
        <div className="detail-colorbar" />
        <div className="subway-detail-title-text">
          <h1 className="detail-title-name">{subwayInfo.STATION_NM}</h1>
          <div className="subway-detail__line-badge">{subwayInfo.LINE_NUM.replace(/^0+/,'')}</div>
          </div>
        <div className="detail-colorbar"></div>
      </div>
      }

      <div className="subway-detail__content">
        
        {/* 로딩/에러 처리 */}
        {loading && <p>실시간 도착 정보를 불러오는 중...</p>}
        {error && <p className="error">에러 발생: {error}</p>}

        {/* 실시간 도착 정보 */}
        {!loading && !error && realtimeArrivalList?.length > 0 ? (
          <>
            {/* 상행 */}
            <div className="subway-detail__info">
              <h3>상행</h3>
              <span className="detail-line none" />
            </div>
            <div>
              {realtimeArrivalList
                .filter(item => item.updnLine === "상행" || item.updnLine === "내선")
                .slice(0, 2)
                .map((train, i) => (
                  <p key={i}><span>첫차{train.arvlMsg2}</span> 막차({train.trainLineNm})</p>
                ))}
            </div>

            {/* 하행 */}
            <div className="subway-detail__info">
              <h3>하행</h3>
              {realtimeArrivalList
                .filter(item => item.updnLine === "하행" || item.updnLine === "외선")
                .slice(0, 2)
                .map((train, i) => (
                  <p key={i}>
                    <span>{train.arvlMsg2}</span> ({train.trainLineNm})
                  </p>
                ))}
            </div>
          </>
        ) : (
          !loading && <p>도착 정보가 없습니다.</p>
        )}
      </div>
    </>
  )
}

export default SubwayStationDetail;