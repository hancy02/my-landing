const content = {
  brand: {
    name: '반띵',
    tagline: '함께 나누는 알뜰 장보기',
  },
  accessibility: {
    navigation: '주요 메뉴',
    nextSection: '다음 섹션으로 이동',
  },
  theme: {
    darkIcon: '☾',
    lightIcon: '☀',
    switchToDark: '다크 모드로 전환',
    switchToLight: '라이트 모드로 전환',
  },
  navigation: [
    { label: '이용 방법', href: '#how-it-works' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '기대 효과', href: '#benefits' },
    { label: '출시 소식', href: '#launch' },
  ],
  hero: {
    eyebrow: '필요한 만큼, 함께 사는 장보기',
    title: '대용량 할인, 필요한 만큼만 나눠요',
    description:
      '혼자 사기 부담스러운 상품을 함께 구매하고 비용과 양을 나눠 보세요.',
    action: '출시 알림 신청',
    visual: {
      label: '함께 사면 더 가볍게',
      product: '대용량 장보기',
      quantity: '필요한 만큼',
      share: '함께 나눠요',
      badge: '알뜰한 소비',
    },
  },
  problems: {
    id: 'problems',
    eyebrow: '공감해요',
    title: '이런 장보기, 부담스러우셨나요?',
    description:
      '대용량 상품은 저렴해도 양이 많아 구매를 망설이게 될 수 있어요.',
    cards: [
      {
        icon: '📦',
        title: '양이 너무 많아요',
        description: '필요한 양보다 많이 사게 될까 걱정돼요.',
      },
      {
        icon: '🛒',
        title: '혼자 사기 부담스러워요',
        description: '저렴한 상품도 혼자 다 쓰기 어렵다면 망설여져요.',
      },
      {
        icon: '🥬',
        title: '남길까 봐 걱정돼요',
        description: '다 쓰지 못하고 남을까 신경 쓰여요.',
      },
    ],
  },
  howItWorks: {
    id: 'how-it-works',
    eyebrow: '간단한 네 단계',
    title: '반띵 이용 방법',
    description: '원하는 상품을 등록하고, 함께 구매할 사람과 나눠 보세요.',
    steps: [
      { number: '01', icon: '📍', title: '매장 선택', description: '구매할 매장 지점을 선택해요.' },
      { number: '02', icon: '🧺', title: '상품 등록', description: '함께 사고 싶은 상품을 등록해요.' },
      { number: '03', icon: '🤝', title: '참여자 매칭', description: '공동구매에 참여할 사람을 찾아요.' },
      {
        number: '04',
        icon: '✂️',
        title: '상품과 비용 나누기',
        description: '함께 구매한 상품과 비용을 나눠요.',
      },
    ],
  },
  faq: {
    id: 'faq',
    eyebrow: '궁금한 점을 모았어요',
    title: '자주 묻는 질문',
    description: '반띵 이용에 대해 자주 궁금해하시는 내용을 확인해 보세요.',
    items: [
      {
        question: '반띵은 어떤 서비스인가요?',
        answer: '대용량 상품을 함께 구매하고 필요한 양과 비용을 나누도록 돕는 서비스예요.',
      },
      {
        question: '반띵은 어떻게 이용하나요?',
        answer: '매장을 선택하고 상품을 등록한 뒤, 함께 구매할 사람을 찾아 상품과 비용을 나눠요.',
      },
      {
        question: '대용량 상품을 혼자 모두 구매해야 하나요?',
        answer: '아니요. 함께 구매할 사람과 상품을 나누어 각자 필요한 만큼 가져갈 수 있어요.',
      },
    ],
  },
  waitlist: {
    id: 'waitlist',
    eyebrow: '출시 소식 기다리기',
    title: '반띵 출시를 가장 먼저 만나보세요',
    description:
      '이메일을 등록하면 이 브라우저에 저장돼요. 출시 소식 발송 기능은 아직 준비 중이에요.',
    emailLabel: '이메일 주소',
    placeholder: '이메일 주소를 입력해 주세요',
    submit: '등록하기',
    error: '이메일 주소 형식을 확인해 주세요.',
    done: '대기자 등록이 완료됐어요.',
    duplicate: '이미 등록된 이메일 주소예요.',
    storageError: '이 브라우저에 등록 정보를 저장하거나 읽을 수 없어요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  benefits: {
    id: 'benefits',
    eyebrow: '반띵과 함께',
    title: '반띵으로 달라지는 장보기',
    description: '대용량 상품을 필요한 만큼 나눠 구매할 수 있도록 도와요.',
    cards: [
      {
        icon: '🏷️',
        title: '대용량의 가격 혜택',
        description: '할인점의 대용량 상품을 함께 구매해요.',
      },
      {
        icon: '🤲',
        title: '필요한 양만큼',
        description: '혼자 감당하기 어려운 상품을 나눠 가져요.',
      },
      {
        icon: '🌿',
        title: '남김 걱정 덜기',
        description: '필요한 만큼 나누면 남는 부담을 줄이는 데 도움이 돼요.',
      },
    ],
  },
  launch: {
    id: 'launch',
    eyebrow: '곧 만나요',
    title: '반띵 출시 소식을 먼저 만나보세요',
    description: '반띵 출시를 준비 중이에요. 새로운 소식과 함께 곧 만나요.',
    note: '반띵을 열심히 준비하고 있어요.',
    action: '반띵 둘러보기',
  },
  footer: {
    description: '대용량의 혜택은 함께, 장보기는 가볍게.',
    copyright: '© 반띵. 함께 나누는 알뜰 장보기.',
  },
}

export default content
