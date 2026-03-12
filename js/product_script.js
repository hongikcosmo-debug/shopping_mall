document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get('id'));

    fetch('./json/product_sub.json')
        .then(res => res.json())
        .then(data => {
            const product = data.find(item => item.id === productId);
            if (product) {
                renderDetail(product);
            } else {
                document.getElementById('product-detail-content').innerHTML = "<h2>상품을 찾을 수 없습니다.</h2>";
            }
        });
});

function renderDetail(p) {
    const container = document.getElementById('product-detail-content');

    container.innerHTML = `
        <div class="detail-main-wrapper">
            <div class="detail-visual-box">
                <img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/600x600?text=No+Image'">
            </div>

            <div class="detail-info-sticky">
                <h2>${p.name}</h2>
                <p class="price">${p.price} KRW</p>
                
                <div class="option-group">
                    <label>COLOR OPTION</label>
                    <select>
                        <option>컬러를 선택해주세요</option>
                        <option>Natural Wood</option>
                        <option>Deep Walnut</option>
                    </select>
                </div>

                <div class="action-btns">
                    <div class="btn btn-cart">ADD TO CART</div>
                    <div class="btn btn-buy">BUY NOW</div>
                </div>
            </div>
        </div>

        <div class="detail-content-area">
            <h3 class="section-title">DETAILS</h3>
            <div class="detail-images">
                ${p.detailImages.map(imgSrc => `
                    <img src="${imgSrc}" alt="상세설명" onerror="this.style.display='none'">
                `).join('')}
            </div>

            <div class="spec-container">
                <h3 class="section-title">PRODUCT SPEC</h3>
                <table class="spec-table">
                    ${Object.entries(p.specs).map(([key, value]) => `
                        <tr>
                            <th>${key}</th>
                            <td>${value}</td>
                        </tr>
                    `).join('')}
                </table>
            </div>
        </div>
    `;
}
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