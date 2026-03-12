


document.addEventListener('DOMContentLoaded', () => {
    fetch('json/data.json')
        .then(response => response.json())
        .then(data => {
            initApp(data);
        });
        
    fetch('json/data.json')
        .then(res => res.json())
        .then(data => {
            const bedroom = data.bedroomSection;
            
            // 1. 인트로 섹션 렌더링
            const introSection = document.getElementById('bedroom-intro-section');
            introSection.innerHTML = `
                <div class="section-head">
                    <h2>${bedroom.title}</h2>
                    <p>${bedroom.subtitle}</p>
                </div>
                <div class="inner-container">
                    <div class="promo-banner">
                        <div class="promo-text">
                            <span class="eng">${bedroom.mainBanner.engTitle}</span>
                            <h3>${bedroom.mainBanner.korTitle}</h3>
                            <p class="desc">${bedroom.mainBanner.description}</p>
                            <div class="more-btn">MORE</div>
                        </div>
                        <div class="promo-image">
                            <img src="${bedroom.mainBanner.bgImage}" alt="Main Banner">
                        </div>
                    </div>
                </div>
            `;

            // 2. 상품 그리드 렌더링
             /*
            const gridContainer = document.getElementById('bedroom-grid');
            bedroom.items.forEach(item => {
                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = `
                    <div class="img-box">
                        <img src="${item.img}" alt="${item.name}">
                    </div>
                    <div class="product-info">
                        <p class="p-name">${item.name}</p>
                        <p class="p-origin">${item.price.toLocaleString()}원</p>
                        <div class="p-price-wrap">
                            <span class="p-discount">${item.discount}%</span>
                            <span class="p-sale">${item.salePrice.toLocaleString()}원</span>
                        </div>
                    </div>
                `;
                gridContainer.appendChild(card);
            });*/
            // [수정 후]
            const gridContainer = document.getElementById('bedroom-grid');
            bedroom.items.forEach(item => {
                // 1. div 대신 a 태그를 생성합니다.
                const card = document.createElement('a'); 
                card.className = 'product-card';
                // 2. 클릭 시 이동할 경로를 설정합니다 (id 전달)
                card.href = `sub.html?id=${item.id}`; 
                // 3. 링크 스타일 초기화 (밑줄 방지 등)
                card.style.textDecoration = 'none';
                card.style.color = 'inherit';
                card.style.display = 'block';

                card.innerHTML = `
                    <div class="img-box">
                        <img src="${item.img}" alt="${item.name}">
                    </div>
                    <div class="product-info">
                        <p class="p-name">${item.name}</p>
                        <p class="p-origin">${item.price.toLocaleString()}원</p>
                        <div class="p-price-wrap">
                            <span class="p-discount">${item.discount}%</span>
                            <span class="p-sale">${item.salePrice.toLocaleString()}원</span>
                        </div>
                    </div>
                `;
                gridContainer.appendChild(card);
            });
        });
});






//Slider 렌더링
function renderSlider(banners) {
    const slider = document.getElementById('main-slider');
    banners.forEach(banner => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        // 이미지 경로 예시: img/banner1.jpg (실제 이미지가 있어야 보입니다)
        slide.style.backgroundImage = `url('${banner.image}')`;
        slide.style.backgroundColor = '#ccc'; // 이미지 없을 때 대비
        slide.innerHTML = `
            <div class="slide-content">
                <h2>${banner.title}</h2>
                <p>${banner.desc}</p>
            </div>
        `;
        slider.appendChild(slide);
    });
}

// weekly best 카테고리 렌더링
function renderCategories(categories) {
    const catList = document.getElementById('category-list');
    
    // 💡 핵심: 렌더링 시작 전 카테고리 리스트 내부를 비워줍니다.
    catList.innerHTML = ''; 

    categories.forEach(cat => {
        const item = document.createElement('div');
        item.className = 'cat-item';
        item.innerHTML = `
            <img src="${cat.icon}" alt="${cat.name}">
            <p>${cat.name}</p>
        `;
        catList.appendChild(item);
    });
}

// weekly best 상품 렌더링
function renderProducts(products) {
    const productGrid = document.getElementById('product-list');
    
    // 기존 내용을 비웁니다.
    productGrid.innerHTML = ''; 

    // map을 사용하여 각 상품을 <a> 태그로 감싸서 생성합니다.
    productGrid.innerHTML = products.map(p => `
        <a href="sub.html?id=${p.id}" class="product-card" style="text-decoration: none; color: inherit; display: block;">
            <div class="product-img">
                ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
                <img src="${p.image}" alt="${p.name}">
            </div>
            <p class="p-name">${p.name}</p>
            <p class="p-price">${p.price}원</p>
        </a>
    `).join('');
}

// 슬라이더 로직
let currentIdx = 0;
let slideInterval; // 타이머를 담을 변수
const slideCount = 5;



function initApp(data) {
    renderSlider(data.banners);
    renderCategories(data.categories);
    renderProducts(data.products);
    
    // 버튼 이벤트 리스너 등록
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    prevBtn.addEventListener('click', () => {
        moveSlide('prev');
        resetTimer(); // 클릭 시 타이머 리셋
    });

    nextBtn.addEventListener('click', () => {
        moveSlide('next');
        resetTimer(); // 클릭 시 타이머 리셋
    });

    // 자동 슬라이드 시작
    startAutoSlide();
}

// 슬라이드 이동 함수
function moveSlide(direction) {
    const slider = document.getElementById('main-slider');
    
    if (direction === 'next') {
        currentIdx = (currentIdx + 1) % slideCount;
    } else {
        currentIdx = (currentIdx - 1 + slideCount) % slideCount;
    }
    
    slider.style.transform = `translateX(-${currentIdx * 100}%)`;
}

// 자동 슬라이드 시작 함수
function startAutoSlide() {
    slideInterval = setInterval(() => {
        moveSlide('next');
    }, 3000);
}

// 타이머 리셋 함수 (버튼 클릭 시 호출)
function resetTimer() {
    clearInterval(slideInterval); // 기존 타이머 정지
    startAutoSlide(); // 3초 뒤부터 다시 동작하도록 새로 시작
}

// (기타 renderSlider, renderCategories 등의 함수는 이전과 동일)




//header 표시
document.addEventListener('DOMContentLoaded', () => {
    fetch('json/data.json')
        .then(res => res.json())
        .then(data => {
            // 유틸리티 메뉴 렌더링
            const utilUl = document.getElementById('util-menu');
            data.topLinks.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `<a href="${item.url}">${item.name}</a>`;
                utilUl.appendChild(li);
            });

            // 메인 네비게이션 렌더링 (변경된 ID 및 Key 사용)
            const navUl = document.getElementById('navigation-menu');
            data.gnbItems.forEach(item => {
                const li = document.createElement('li');
                
                // 조건별 클래스 추가
                if (item.styleClass) li.classList.add(item.styleClass);
                if (item.hasDot) li.classList.add('dot');

                let htmlContent = `<a href="${item.url}">`;
                if (item.emoji) htmlContent += `<span style="margin-right:4px">${item.emoji}</span>`;
                htmlContent += `${item.name}</a>`;

                li.innerHTML = htmlContent;
                navUl.appendChild(li);
            });
        });
});

//footer
document.addEventListener('DOMContentLoaded', () => {
    fetch('./json/data.json')
        .then(res => res.json())
        .then(data => {
            // 기존 코드들...
            renderFooter(data.footerData);
        });

    function renderFooter(f) {
        const top = document.getElementById('footer-top-content');
        const bottom = document.getElementById('footer-bottom-content');

        // 상단 정보 구성
        top.innerHTML = `
            <div class="f-company-info">
                <h2>${f.company}</h2>
                <div class="f-info-list">
                    <p>상호: ${f.info.name} &nbsp; 대표: ${f.info.owner} &nbsp; 대표전화: ${f.info.tel}</p>
                    <p>주소: ${f.info.address}</p>
                    <p>사업자등록번호: ${f.info.bizNumber} &nbsp; 통신판매업 신고번호: ${f.info.mailOrderNumber}</p>
                    <p>개인정보 보호책임자: ${f.info.privacyOfficer} &nbsp; E-mail: ${f.info.email}</p>
                </div>
            </div>
            
            <div class="f-customer-center">
                <h3>${f.customerCenter.title}</h3>
                <span class="tel-num">${f.customerCenter.number}</span>
                ${f.customerCenter.hours.map(h => `<p>${h}</p>`).join('')}
                <div class="sns-icons">
                    <img src="img/footer/1.png" alt="insta">
                    <img src="img/footer/2.png" alt="youtube">
                    <img src="img/footer/3.png" alt="blog">
                    <img src="img/footer/4.png" alt="facebook">
                </div>
            </div>

            <div class="f-service-info">
                <h3>서비스 정보</h3>
                <ul>
                    ${f.serviceLinks.map(link => `
                        <li><a href="${link.url}" class="${link.bold ? 'bold' : ''}">${link.name}</a></li>
                    `).join('')}
                </ul>
            </div>
        `;


    }
});
