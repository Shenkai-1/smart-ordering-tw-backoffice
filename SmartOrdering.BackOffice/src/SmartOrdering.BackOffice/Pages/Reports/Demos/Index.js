/**
 * @file SmartOrdering.BackOffice/Pages/Reports/Demos/Index.js
 * @summary Promotions Promotions Index Page
 * @version 0.0.1
 * @author Le Xuan Manh - lxmanh@gmail.com
 * @description This file contains the JavaScript code for the Promotions Promotions Index Page.
 */

'use strict';
// Main function to handle the page
(function($) {

  $('#AbpContentToolbar').hide();


  // 1. Define variables

  const localize = function(key) {
    return abp.localization.getResource('AbpUi')(key);
  };
  const lso = abp.localization.getResource('SmartOrdering');  // SmartOrdering localization (from shared resource)
  const l = abp.localization.getResource('BackOffice');       // BackOffice localization (this module)

    // Hàm createPromotion đã được định nghĩa
    const createPromotion = function (input, ajaxParams) {
        return abp.ajax($.extend(true, {
            url: abp.appPath + 'api/app/promotion',
            type: 'GET',
            data: JSON.stringify(input),
            contentType: 'application/json',
            processData: false
        }, $.extend(true, {}, ajaxParams)));
    };

    // Lắng nghe sự kiện submit
    $('#promotionForm').on('submit', async function (event) {
        event.preventDefault();

        const promoId = $('#promoId').val();

        try {
            // 1. Gửi yêu cầu đến API để lấy dữ liệu
            const response = await createPromotion({ id: promoId }, {});
            console.log(response);
            // 2. Tạo PDF từ dữ liệu trả về
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            doc.text('Name', 10, 10); // Tiêu đề
            doc.text(`MinimumPurchaseAmount: ${response.name}`, 10, 20); // ID
            doc.text(`StartDate: ${response.startdate}`, 10, 30); // Tên chương trình
            doc.text(`EndDate: ${response.description}`, 10, 40); // Mô tả

            // Xuất PDF ra URL dạng base64
            const pdfData = doc.output('datauristring');

            // 3. Hiển thị PDF trong iframe
            $('#pdfFrame').attr('src', pdfData);
        } catch (error) {
            // Xử lý lỗi nếu xảy ra
            console.error('Error:', error);
            alert('Failed to fetch or create report!');
        }
    });
})(jQuery);