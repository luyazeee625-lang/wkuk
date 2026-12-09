/* 홈페이지에서 바뀌는 값은 여기만 고친다. 비워 두면 해당 기능이 숨겨진다.
   버튼 문구는 채워진 정도에 따라 자동으로 바뀐다:
     appStore 가 있으면   -> "App Store에서 받기" (컴퓨터에서는 QR 코드도 보임)
     preorderForm 이 있으면 -> "체험단 신청하기"
     둘 다 비면           -> "곧 출시돼요" (눌리지 않음)
*/
window.SITE_CONFIG = {
  appStore: "https://apps.apple.com/app/apple-store/id6820794194?pt=129531755&ct=homepage&mt=8", // 11-26 출시. 출시 뒤 App Store 주소 (https://apps.apple.com/...)
  preorderForm: "",   // 체험단 신청 설문 주소 (구글 폼 등)
  instagram: "https://www.instagram.com/whokill_ukill/", // 후킬유킬 인스타그램 주소 (https://www.instagram.com/아이디/)
  contactEmail: "wkuk.help@gmail.com"
};
