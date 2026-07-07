const translations = {
    en: {
        home: "HOME",
        shop: "SHOP",
        about: "ABOUT",
        contact: "CONTACT",
        heroTitle: "STAY DIFFERENT.",
        heroSubtitle: "BORN DIFFERENT",
        shopNow: "SHOP NOW",
        featured: "FEATURED COLLECTION",
        addToCart: "ADD TO CART",
        buyNow: "BUY NOW",
        checkout: "CHECKOUT"
    },

    ar: {
        home: "الرئيسية",
        shop: "المتجر",
        about: "من نحن",
        contact: "تواصل معنا",
        heroTitle: "خليك مختلف",
        heroSubtitle: "اصنع طريقك",
        shopNow: "تسوق الآن",
        featured: "أحدث المنتجات",
        addToCart: "أضف للسلة",
        buyNow: "اشتر الآن",
        checkout: "الدفع"
    }
};

let currentLang = "en";

function changeLanguage(lang){

    currentLang = lang;

    document.querySelectorAll("[data-lang]").forEach(item=>{

        const key = item.dataset.lang;

        if(translations[lang][key]){

            item.innerHTML = translations[lang][key];

        }

    });

    document.documentElement.lang = lang;

    if(lang==="ar"){

        document.body.dir="rtl";

    }else{

        document.body.dir="ltr";

    }

}