// ==========================================
    // 🔴 ส่วน Mock Data (ข้อมูลสมมติ)
    // ==========================================
    const mockData = [
      {
        order: "รองเท้า Nike Dunk Low สี Panda",
        orderNo: "OD-88801",
        status: "ontheway",
        remark: "-",
        image: "https://images.unsplash.com/photo-1627637454030-5ddd536e06e5?w=500",
        date: "10 ก.พ. 67"
      },
      {
        order: "กระเป๋า COS Quilted Bag (Micro)",
        orderNo: "OD-88802",
        status: "wating",
        remark: "รอร้านจีนคอนเฟิร์ม",
        image: "" // ไม่มีรูป
      },
      {
        order: "เสื้อยืด Baby Tee ลายดอกไม้",
        orderNo: "OD-88803",
        status: "shipped",
        remark: "EMS: EI123456789TH",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
      }
    ];

    const fbInput = document.getElementById("fbNameInput");

    // กด Enter เพื่อค้นหา
    fbInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") searchOrders();
    });

    function searchOrders() {
      const rawName = fbInput.value;
      if (!rawName) {
        alert("กรุณาพิมพ์ชื่อก่อนค้นหา (พิมพ์อะไรก็ได้ในโหมดทดสอบ)");
        return;
      }

      // Reset UI
      document.getElementById("loader").style.display = "block";
      document.getElementById("result").innerHTML = "";
      
      // *** แก้ไข: ซ่อน header ใหม่ (resultHeader) แทน userHeader เดิม ***
      const header = document.getElementById("resultHeader");
      if(header) header.style.display = "none";

      // จำลองการโหลด 1 วินาที (Simulate Network Delay)
      setTimeout(() => {
        // เรียกใช้ mockData ส่งไปที่ showResult
        showResult(mockData, rawName);
      }, 800);
    }

    // --- ฟังก์ชัน Helper ---
    function getStatusConfig(status) {
      const statusMap = {
        "wating": { label: "รอกดสินค้า", class: "st-waiting", icon: "fa-clock" },
        "ordered": { label: "กดสินค้าแล้ว", class: "st-ordered", icon: "fa-check-circle" },
        "dispatched": { label: "ร้านจีนจัดส่งแล้ว", class: "st-china-sent", icon: "fa-solid fa-truck-front" },
        "arrived": { label: "สินค้าถึงโกดังจีน", class: "st-warehouse", icon: "fa-warehouse" },
        "ontheway": { label: "สินค้ากำลังมาไทย", class: "st-ontheway", icon: "fa-truck-fast" },
        "checking": { label: "เช็กสินค้า/รอส่ง", class: "st-checking", icon: "fa-box-open" },
        "shipped": { label: "จัดส่งแล้ว", class: "st-shipped", icon: "fa-house-chimney" },
        "wait-group": { label: "รอรวมสินค้า", class: "st-wait-group", icon: "fa-layer-group" }
      };

      const key = status ? status.toString().toLowerCase().trim() : "";
      return statusMap[key] || { label: status, class: "st-wait-group", icon: "fa-box" };
    }

    // --- ฟังก์ชันหลักที่แก้ไขใหม่ ---
    function showResult(data, searchedName) {
      document.getElementById("loader").style.display = "none";
      const resultBox = document.getElementById("result");

      // *** จุดที่แก้ไข: เปลี่ยนมาใช้ resultHeader และ resultCount ***
      const resultHeader = document.getElementById("resultHeader");
      const countSpan = document.getElementById("resultCount");

      if (data.error) {
        resultBox.innerHTML = `<div style="text-align:center; width:100%; grid-column: 1/-1;">
          <h3 style="background:#fee2e2; color:#ef4444; padding:15px; border-radius:10px; border:1px solid #fecaca;">${data.error}</h3>
        </div>`;
        return;
      }

      // อัปเดตตัวเลขรายการและแสดง Header
      if(countSpan) countSpan.innerText = data.length;
      if(resultHeader) resultHeader.style.display = "flex";

      let html = "";
      data.forEach(row => {
        const statusConfig = getStatusConfig(row.status || row.status_raw);

        // Image Logic
        let imgUrl = 'https://cdn-icons-png.flaticon.com/512/679/679720.png';
        if (row.image && row.image.startsWith('http')) {
           imgUrl = row.image;
        }

        html += `
          <div class="order-card">
            <div class="card-header">
              <span class="order-id">Order #${row.orderNo}</span>
            </div>
            
            <div class="card-body">
              <img src="${imgUrl}" 
                   class="product-img" 
                   alt="Product"
                   referrerpolicy="no-referrer"
                   onerror="this.onerror=null; this.src='https://cdn-icons-png.flaticon.com/512/679/679720.png';">
                   
              <div class="product-details">
                <h4>${row.order}</h4>
              </div>
            </div>

            <div class="card-footer">        
              <div class="status-row">
                <div class="status-badge ${statusConfig.class}">
                  <i class="fa-solid ${statusConfig.icon}"></i> ${statusConfig.label} 
                </div>
                
                ${row.date ? `
                  <div class="date-group">
                    <div class="date-label">อัปเดตสถานะล่าสุด</div>
                    <div class="date-text">${row.date}</div>
                  </div>
                `: ""}
              </div>
              
              <div class="remark-box">
                <i class="fa-solid fa-pen-to-square"></i>
                <span>${row.remark}</span>
              </div>
            </div>
          </div>`; 
      });

      resultBox.innerHTML = html;
    }