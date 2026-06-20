/**
 * ZooS Mock API System
 */

const MOCK_DB = {
  properties: [
    {
      id: 'jeju-01', region: 'jeju',
      title: '제주 협재 해수욕장 근처 감성 독채 스테이',
      badge: '인기 TOP 1', priceWeek: 200000, priceMonth: 800000,
      priceDisplay: '주 20만 원대 ~', location: '제주특별자치도',
      locationDetail: '제주·협재',
      thumbGrad: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      rating: 4.8, reviewCount: 124, type: 'move', pet: false,
      desc: '제주 협재 해수욕장에서 도보 5분 거리에 위치한 감성 독채 스테이입니다.',
      host: { name: '김제주', verified: true }, directRegister: false,
      amenities: ['wifi', 'parking', 'kitchen', 'tv']
    },
    {
      id: 'gangneung-01', region: 'gangneung',
      title: '강릉 경포호 앞 전망 좋은 아파트',
      badge: '바로 입주 가능', priceWeek: 150000, priceMonth: 600000,
      priceDisplay: '주 15만 원대 ~', location: '강원도 강릉시',
      locationDetail: '강릉·경포',
      thumbGrad: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      rating: 4.5, reviewCount: 89, type: 'workation', pet: true,
      desc: '경포호 앞에서 일출을 감상할 수 있는 아파트입니다. 반려동물 동반 가능.',
      host: { name: '이강릉', verified: true }, directRegister: false,
      amenities: ['wifi', 'parking', 'kitchen', 'tv', 'pet']
    },
    {
      id: 'busan-01', region: 'busan',
      title: '부산 해울대 마린시티 오션뷰 오피스텔',
      badge: '반려동물 OK', priceWeek: 250000, priceMonth: 1000000,
      priceDisplay: '주 25만 원대 ~', location: '부산광역시 해울대구',
      locationDetail: '부산·해울대',
      thumbGrad: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      rating: 4.9, reviewCount: 256, type: 'pet', pet: true,
      desc: '해울대 마린시티 오션뷰 오피스텔입니다. 반려동물 동반 가능.',
      host: { name: '박부산', verified: true }, directRegister: false,
      amenities: ['wifi', 'parking', 'kitchen', 'tv', 'gym', 'pet']
    },
    {
      id: 'yeosu-01', region: 'yeosu',
      title: '여수 엑스포역 근처 복층 오피스텔',
      badge: '신규 등록', priceWeek: 120000, priceMonth: 480000,
      priceDisplay: '주 12만 원대 ~', location: '전라남도 여수시',
      locationDetail: '여수·엑스포',
      thumbGrad: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      rating: 4.3, reviewCount: 67, type: 'rural', pet: false,
      desc: '여수 엑스포역에서 도보 3분 거리에 위치한 복층 오피스텔입니다.',
      host: { name: '최여수', verified: false }, directRegister: true,
      amenities: ['wifi', 'kitchen', 'tv']
    },
    {
      id: 'seoul-01', region: 'seoul',
      title: '강남역 도보 5분 신축 원룸',
      badge: '인기 TOP 3', priceWeek: 350000, priceMonth: 1400000,
      priceDisplay: '주 35만 원대 ~', location: '서울특별시 강남구',
      locationDetail: '서울·강남',
      thumbGrad: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      rating: 4.7, reviewCount: 312, type: 'move', pet: false,
      desc: '강남역에서 도보 5분 거리에 위치한 신축 원룸입니다.',
      host: { name: '정강남', verified: true }, directRegister: false,
      amenities: ['wifi', 'parking', 'kitchen', 'tv', 'gym']
    },
    {
      id: 'jeonju-01', region: 'jeonju',
      title: '전주 한옥마을 근처 전통 한옥',
      badge: '바로 입주 가능', priceWeek: 180000, priceMonth: 720000,
      priceDisplay: '주 18만 원대 ~', location: '전라북도 전주시',
      locationDetail: '전주·한옥마을',
      thumbGrad: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      rating: 4.6, reviewCount: 156, type: 'workation', pet: false,
      desc: '전주 한옥마을에서 도보 10분 거리에 위치한 전통 한옥입니다.',
      host: { name: '이전주', verified: true }, directRegister: false,
      amenities: ['wifi', 'kitchen', 'tv']
    }
  ],
  users: [
    { id: 1, email: 'test@zoos.com', password: '1234', name: '테스트', type: 'user' },
    { id: 2, email: 'agent@zoos.com', password: '1234', name: '공인중개사', type: 'agent' }
  ]
};

const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

const api = {
  async getPopularSpots(limit = 4) {
    await delay();
    return MOCK_DB.properties
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit)
      .map(p => ({
        id: p.id, region: p.region, title: p.title,
        badge: p.badge, priceDisplay: p.priceDisplay,
        location: p.location, locationDetail: p.locationDetail,
        thumbGrad: p.thumbGrad, rating: p.rating, reviewCount: p.reviewCount, directRegister: p.directRegister, host: p.host
      }));
  },

  async getProperties(filters = {}) {
    await delay(500);
    let results = [...MOCK_DB.properties];
    if (filters.region) results = results.filter(p => p.region === filters.region);
    if (filters.type) results = results.filter(p => p.type === filters.type);
    if (filters.pet === 'true') results = results.filter(p => p.pet);
    return results;
  },

  async getPropertyById(id) {
    await delay(400);
    const property = MOCK_DB.properties.find(p => p.id === id);
    if (!property) throw new Error('매물을 찾을 수 없습니다.');
    return property;
  },

  async login(email, password) {
    await delay(600);
    const user = MOCK_DB.users.find(u => u.email === email && u.password === password);
    if (!user) throw new Error('이메일 또는 비밀번호가 일치하지 않습니다.');
    const token = btoa(JSON.stringify({ id: user.id, email: user.email, name: user.name, type: user.type }));
    return { token, user: { id: user.id, email: user.email, name: user.name, type: user.type } };
  },

  async signup(data) {
    await delay(800);
    const exists = MOCK_DB.users.find(u => u.email === data.email);
    if (exists) throw new Error('이미 가입된 이메일입니다.');
    const newUser = { id: MOCK_DB.users.length + 1, email: data.email, password: data.password, name: data.name, type: data.type || 'user' };
    MOCK_DB.users.push(newUser);
    const token = btoa(JSON.stringify({ id: newUser.id, email: newUser.email, name: newUser.name, type: newUser.type }));
    return { token, user: { id: newUser.id, email: newUser.email, name: newUser.name, type: newUser.type } };
  }
};

window.api = api;

