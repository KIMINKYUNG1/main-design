import "./App.css";
function App() {
  return (
    <div className="page">
      {/* 헤더 */}
      <header className="header">
        <h1>🍞 Bakery Map</h1>

        <button className="login-btn">로그인</button>
      </header>

      {/* 메인 영역 */}
      <main className="hero">
        <h2>
          오늘은 어떤 빵을
          <br />
          찾고 있나요? 🥐
        </h2>

        <p>내 주변 맛있는 빵집을 지도에서 찾아보세요.</p>

        {/* 검색창 */}
        <div className="search-box">
          <input placeholder="지역 또는 빵집 검색" />

          <button>검색</button>
        </div>

        {/* 카드 */}
        <section className="cards">
          <div className="card">
            <div className="icon">📍</div>

            <h3>지도 검색</h3>

            <p>가까운 빵집 위치를 확인하세요.</p>
          </div>

          <div className="card">
            <div className="icon">🥐</div>

            <h3>빵집 추천</h3>

            <p>인기 있는 베이커리를 찾아보세요.</p>
          </div>

          <div className="card">
            <div className="icon">⭐</div>

            <h3>리뷰 확인</h3>

            <p>방문자의 후기를 확인하세요.</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
