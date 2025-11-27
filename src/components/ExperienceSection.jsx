import 'animate.css';
import { useState } from 'react';

function ExperienceSection() {
  const [activeExperience, setActiveExperience] = useState(null);

  const experiences = [
    {
      id: 1,
      period: "2019.03 ~ 2025.02",
      title: "원광대학교 컴퓨터공학과",
      description: "졸업",
      type: "education",
      photos: [
        {
          id: 1,
          image: '/images/대학1.jpg',
          title: '대학교 프로젝트',
          description: '팀 프로젝트 활동'
        },
        {
          id: 2,
          image: '/images/대학2-1.jpg',
          title: '학과 활동',
          description: '컴퓨터공학과 활동'
        },
        {
          id: 3,
          image: '/images/대학3.jpg',
          title: '강사활동',
          description: '대학교 방과후 강사활동'
        }
      ]
    },
    {
      id: 2,
      period: "2024.10.09 ~ 2025.03",
      title: "인터코어",
      description: "PM 개발자",
      type: "work",
      photos: [
        {
          id: 4,
          image: '/images/인터코어.jpg',
          title: '인터코어 근무',
          description: 'PM 개발자로 활동'
        }
      ]
    },
    {
      id: 3,
      period: "2025.03 ~ 2025.09",
      title: "코리아 요리학원",
      description: "사업부",
      type: "work",
      photos: [
        {
          id: 5,
          image: '/images/명함.png',
          title: '사업부 경험',
          description: '코리아 요리학원에서의 활동'
        },
        {
          id: 6,
          image: '/images/매출.png',
          title: '매출 달성',
          description: '개인 매출 6000만원 달성'
        }
      ]
    }
  ];

  return (
    <section
      className="py-16 sm:py-20 lg:py-24 bg-gray-50 font-sans text-black relative overflow-hidden"
      style={{
        // 물고기 배경 이미지는 opacity를 낮추기 위해 배경에서 빼고 img로 고정 배치
      }}
    >
      {/* opacity 낮춘 물고기 배경 고정(사이즈 변하지 않게 absolute로, pointer-events-none, opacity) */}
      <img
        src="/images/물고기.png"
        alt=""
        className="absolute right-0 bottom-0 pointer-events-none z-0"
        style={{
          opacity: 0.25, // 더 낮은 투명도 (0.2~0.3 권장)
          width: '420px', // 원하는 고정 사이즈
          maxWidth: '38vw', // 화면에 맞는 적절한 크기(조절가능)
          minWidth: '195px', // 모바일에서 너무 작아지지 않게
          height: 'auto',
          objectFit: 'contain',
          transition: 'none', // 클릭 시 변화없게
          userSelect: 'none',
        }}
        draggable={false}
      />

      <div className="mx-auto px-4 lg:max-w-lg 2xl:max-w-2xl relative z-10">
        <div className="text-left mb-8">
          <h2 className="sm:text-xl 2xl:text-3xl lg:text-4xl font-bold mb-4 text-black">
            Experience
          </h2>
          <p className="text-gray-600 text-base lg:text-lg">
            지금까지의 여정과 경험을 소개합니다 (박스를 클릭해 사진을 확인해주세요)
          </p>
        </div>

        <div className="space-y-8 sm:space-y-12">
          {experiences.map((experience, index) => (
            <div key={experience.id}>
              <div
                className={`flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-8 p-4 sm:p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 animate__animated animate__fadeInUp cursor-pointer ${
                  activeExperience === experience.id ? 'ring-2 ring-[#b9f0ea]' : ''
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
                onClick={() => setActiveExperience(activeExperience === experience.id ? null : experience.id)}
              >
                {/* 기간 */}
                <div className="flex-shrink-0 w-full lg:w-auto">
                  <span className="inline-block px-3 py-2 bg-[#b9f0ea] bg-opacity-20 text-[#2d5a5a] text-xs sm:text-base font-medium rounded-full whitespace-nowrap">
                    {experience.period}
                  </span>
                </div>

                {/* 구분선 */}
                <div className="hidden lg:block w-8 h-0.5 bg-[#b9f0ea] flex-shrink-0"></div>

                {/* 내용과 아이콘을 함께 배치 */}
                <div className="flex items-center gap-4 flex-1 w-full lg:w-auto">
                  {/* 내용 */}
                  <div className="flex-1">
                    <h3 className="text-lg sm:text-2xl font-semibold text-gray-800 mb-1 sm:mb-2 leading-tight">
                      {experience.title}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-lg">
                      {experience.description}
                    </p>
                  </div>

                  {/* 아이콘 */}
                  <div className="flex-shrink-0">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${
                      experience.type === 'education' 
                        ? 'bg-blue-100 text-blue-600' 
                        : 'bg-green-100 text-green-600'
                    }`}>
                      {experience.type === 'education' ? (
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* 각 경력별 사진 갤러리 */}
              {activeExperience === experience.id && (
                <div className="mt-4 sm:mt-6 animate__animated animate__fadeIn">
                  <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4 text-center">
                      📸 활동 사진
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      {experience.photos.map((photo, photoIndex) => (
                        <div
                          key={photo.id}
                          className="bg-gray-50 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                          style={{ animationDelay: `${photoIndex * 0.1}s` }}
                        >
                          <div className="aspect-w-16 aspect-h-9">
                            <img
                              src={photo.image}
                              alt={photo.title}
                              className="w-full h-40 sm:h-48 object-cover"
                            />
                          </div>
                          <div className="p-3 sm:p-4">
                            <h5 className="text-sm sm:text-base font-semibold text-gray-800 mb-1 sm:mb-2 break-words">
                              {photo.title}
                            </h5>
                            <p className="text-gray-600 text-xs sm:text-sm break-words">
                              {photo.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* opacity 조정된 물고기 배경 이미지는 위에서 img 태그로 고정 */}
    </section>
  );
}

export default ExperienceSection;
