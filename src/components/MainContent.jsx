import 'animate.css';

// 배너 데이터 (이미지 정보만 유지)
const bannerData = [
  {
    id: 1,
    backgroundImage: '/images/banner/main.jpg'
  }
];

function MainContent() {
  return (
    <section className="font-ssukssuk w-full min-h-screen flex justify-center items-center relative overflow-hidden p-0 m-0">
      <div
        className="w-full flex justify-center items-center relative p-0 m-0 h-full min-h-screen"
      >
        {bannerData.map((banner) => (
          <div key={banner.id} className="w-full h-full relative">
            <img
              src={banner.backgroundImage}
              alt=""
              className="w-full h-full object-cover p-0 m-0 block"
              style={{
                maxHeight: '100vh',
                minHeight: '100vh',
                height: '100vh'
              }}
            />
            {/* SVG 물결 효과 */}
            <div className="absolute left-0 w-full" style={{ bottom: '-1px' }}>
              <svg
                viewBox="0 0 1440 100"
                width="100%"
                height="100%"
                preserveAspectRatio="none"
                style={{ display: "block" }}
              >
                <path
                  d="M0,40 C360,100 1080,0 1440,40 L1440,100 L0,100 Z"
                  fill="#fff"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MainContent;
