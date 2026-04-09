import { FileText, Building2, Users, Briefcase, Shield, Award, Star } from "lucide-react"

const services = [
  {
    icon: FileText,
    title: "비자 업무",
    description: "D-8, F-2, F-4 등 주요 비자 유형의 신청 및 연장 업무를 전문적으로 처리합니다.",
    details: ["D-8 투자비자", "F-2 거주비자", "F-4 재외동포비자", "비자 연장 및 변경"]
  },
  {
    icon: Shield,
    title: "외국인 사범",
    description: "외국인 사범 관련 행정 업무를 전문적으로 처리하여 고객의 권익을 보호합니다.",
    details: ["출입국 위반 대응", "체류자격 회복", "출국유예 신청", "행정심판 대리"]
  },
  {
    icon: Building2,
    title: "조달(국가계약법)",
    description: "국가계약법에 따른 조달 행정 업무를 체계적으로 처리합니다.",
    details: ["조달등록 대행", "입찰참가자격 등록", "국가계약 행정", "조달청 업무 대행"]
  },
  {
    icon: Briefcase,
    title: "법인설립",
    description: "주식회사, 유한회사 등 법인 설립부터 변경등기까지 기업 행정의 전 과정을 지원합니다.",
    details: ["주식회사 설립", "유한회사 설립", "외국인 투자법인", "법인 변경등기"]
  },
  {
    icon: Users,
    title: "인허가 대리",
    description: "복잡한 인허가 절차를 대리하여 사업 시작과 운영에 필요한 모든 행정 업무를 신속하게 처리합니다.",
    details: ["음식점 영업허가", "건설업 면허", "의료기관 개설", "유통업 허가"]
  },
  {
    icon: Award,
    title: "기업인증(ISO)",
    description: "ISO 등 각종 기업인증 취득을 위한 행정 절차를 전문적으로 지원합니다.",
    details: ["ISO 인증 대행", "기업인증 컨설팅", "인증 갱신 관리", "품질경영시스템"]
  },
  {
    icon: Star,
    title: "국가유공자 등록",
    description: "국가유공자 등록 신청 및 관련 행정 절차를 정확하고 신속하게 처리합니다.",
    details: ["국가유공자 등록 신청", "보훈 급여 신청", "유공자 확인 절차", "보훈 행정 대행"]
  }
]

export function ServicesSection() {
  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-gold" />
            <span className="text-gold text-sm tracking-[0.2em] uppercase font-medium">
              전문 분야
            </span>
          </div>
          <h2 className="font-serif text-3xl lg:text-4xl font-medium text-foreground mb-6 text-balance">
            축적된 경험과 전문성으로<br />
            최상의 결과를 약속합니다
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            각 분야별 전문 인력이 체계적인 프로세스로 업무를 진행하며, 
            최신 법규와 행정 동향을 반영한 맞춤형 솔루션을 제공합니다.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card p-8 lg:p-10 border border-border hover:border-gold/30 transition-all duration-300 premium-hover"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-secondary flex items-center justify-center mb-6 group-hover:bg-gold/10 transition-colors">
                <service.icon className="w-6 h-6 text-charcoal group-hover:text-gold transition-colors" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-2xl font-medium text-foreground mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Details */}
              <ul className="grid grid-cols-2 gap-2">
                {service.details.map((detail, detailIndex) => (
                  <li key={detailIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1 h-1 bg-gold rounded-full" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
