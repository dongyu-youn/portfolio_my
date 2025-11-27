import 'animate.css';

function ActivitySection() {
  const links = [
    {
      id: 1,
      title: "GitHub",
      cardTitle: "dongyu-youn - Overview",
      description: "dongyu-youn has 33 repositories available. Follow their code on GitHub.",
      url: "https://github.com/dongyu-youn",
      icon: "💻",
      color: "bg-gray-100"
    },
    {
      id: 2,
      title: "마케팅", 
      cardTitle: "donghe1472 (윤동규) / 작성글 - velog",
      description: "donghe1472님이 작성한 포스트 시리즈들을 확인해보세요.",
      url: "https://blog.naver.com/donghe1472",
      icon: "📝",
      color: "bg-green-100"
    },
    {
      id: 3,
      title: "YouTube",
      cardTitle: "윤동규 - YouTube",
      description: "vlog, 개발 콘텐츠를 확인해보세요.",
      url: "https://youtube.com/@한지리바이",
      icon: "🎥",
      color: "bg-red-100"
    }
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="mx-auto px-4 lg:max-w-lg 2xl:max-w-2xl">
        <div className="text-left mb-8">
          <div className="flex items-center mb-4">
            <img src="/images/link.png" alt="link icon" className="w-12 h-12 mr-4 inline-block align-middle" />
            <h2 className="sm:text-xl 2xl:text-3xl lg:text-4xl font-bold text-gray-800">
              Link
            </h2>
          </div>
          <div className="w-full h-px bg-gray-200 mb-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {links.map((link, index) => (
            <div key={link.id} className="animate__animated animate__fadeInUp" style={{ animationDelay: `${index * 0.2}s` }}>
              <h3 className="text-lg font-bold text-gray-800 mb-3">{link.title}</h3>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-gray-50 border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-base font-semibold text-gray-800 mb-2">
                      {link.cardTitle}
                    </h4>
                    <p className="text-sm text-gray-600 mb-3">
                      {link.description}
                    </p>
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="mr-2">{link.icon}</span>
                      <span className="break-all">{link.url}</span>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ActivitySection;
