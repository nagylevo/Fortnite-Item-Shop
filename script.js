document.addEventListener("DOMContentLoaded", function () {
    let today = new Date();
    let year = today.getFullYear();
    let month = String(today.getMonth() + 1).padStart(2, '0');
    let day = String(today.getDate()).padStart(2, '0');
    let date = year + '-' + month + '-' + day;
    document.getElementById("time").innerHTML = date;
});

function setBundleBackground(rarityValue) {
    switch (rarityValue) {
        case "dc":
            return 'url("Rarities/dcSeries.jpeg")';
        case "icon":
            return 'url("Rarities/iconSeries.jpeg")';
        case "gaminglegends":
            return 'url("Rarities/gamingSeries.jpeg")';
        case "starwars":
            return 'url("Rarities/gamingSeries.jpeg")';
        case "marvel":
            return 'url("Rarities/marvelSeries.jpeg")';
        case "lava":
            return 'url("Rarities/lavaSeries.jpeg")';
        case "shadow":
            return 'url("Rarities/shadowSeries.jpeg")';
        case "slurp":
            return 'url("Rarities/slurpSeries.jpeg")';
        case "dark":
            return 'url("Rarities/darkSeries.jpeg")';
        case "frozen":
            return 'url("Rarities/frozenSeries.jpeg")';
        case "common":
            return 'url("Rarities/common.jpg")';
        case "uncommon":
            return 'url("Rarities/uncommon.jpg")';
        case "rare":
            return 'url("Rarities/rare.jpg")';
        case "epic":
            return 'url("Rarities/epic.jpg")';
        case "legendary":
            return 'url("Rarities/legendary.jpg")';
        case "exotic":
            return 'url("Rarities/exotic.jpg")';
        case "mythic":
            return 'url("Rarities/mythic.jpg")';
        case "jamTrack":
            return 'url("Rarities/jamTrack.jpg")';
        default:
            return 'url("Rarities/common.jpg")';
    }
}

function filterShop() {
    var allChecked = false;

    var LargestOutfitsDiv = document.createElement("div");
    var LargestBundlesDiv = document.createElement("div");
    var LargestJamTrackDiv = document.createElement("div");
    var LargestWrapsDiv = document.createElement("div");
    var LargestEmotesDiv = document.createElement("div");
    var LargestPickaxesDiv = document.createElement("div");
    var LargestBackblingstDiv = document.createElement("div");
    var LargestGlidersDiv = document.createElement("div");
    var LargestShoesDiv = document.createElement("div");
    var LargestWheelsDiv = document.createElement("div");
    var LargestBoostersDiv = document.createElement("div");
    var LargestMicrophonesDiv = document.createElement("div");
    var LargestGuitarsDiv = document.createElement("div");
    var LargestBassesDiv = document.createElement("div");
    var LargestDrumsDiv = document.createElement("div");
    var LargestKeyboardsDiv = document.createElement("div");

    let url = "https://fortnite-api.com/v2/shop";

    fetch(url)
        .then((response) => response.json())
        .then((api) => {
            console.log(api);

            let ShopDiv = document.getElementById("shop");
            ShopDiv.innerHTML = "";

            if (!document.getElementById("outfits").checked && !document.getElementById("bundles").checked && !document.getElementById("jamtracks").checked &&
                !document.getElementById("wraps").checked && !document.getElementById("emotes").checked && !document.getElementById("pickaxes").checked &&
                !document.getElementById("backblings").checked && !document.getElementById("gliders").checked && !document.getElementById("shoes").checked &&
                !document.getElementById("microphones").checked && !document.getElementById("guitars").checked && !document.getElementById("basses").checked &&
                !document.getElementById("drums").checked && !document.getElementById("keyboards").checked && !document.getElementById("wheels").checked &&
                !document.getElementById("boosters").checked) {
                document.getElementById("all").checked = true;
            }

            if (document.getElementById("outfits").checked || document.getElementById("bundles").checked ||
                document.getElementById("jamtracks").checked || document.getElementById("wraps").checked ||
                document.getElementById("emotes").checked || document.getElementById("pickaxes").checked ||
                document.getElementById("backblings").checked || document.getElementById("gliders").checked ||
                document.getElementById("shoes").checked || document.getElementById("microphones").checked ||
                document.getElementById("guitars").checked || document.getElementById("basses").checked ||
                document.getElementById("drums").checked || document.getElementById("keyboards").checked &&
                document.getElementById("wheels").checked && document.getElementById("boosters").checked) {
                document.getElementById("all").checked = false;
                allChecked = false;
                if (document.getElementById("outfits").checked && document.getElementById("bundles").checked &&
                    document.getElementById("jamtracks").checked && document.getElementById("wraps").checked &&
                    document.getElementById("emotes").checked && document.getElementById("pickaxes").checked &&
                    document.getElementById("backblings").checked && document.getElementById("gliders").checked &&
                    document.getElementById("shoes").checked && document.getElementById("microphones").checked &&
                    document.getElementById("guitars").checked && document.getElementById("basses").checked &&
                    document.getElementById("drums").checked && document.getElementById("keyboards").checked &&
                    document.getElementById("wheels").checked && document.getElementById("boosters").checked) {
                    document.getElementById("all").checked = true;
                }
            }

            if (document.getElementById("all").checked) {
                allChecked = true;
                document.getElementById("jamtracks").checked = true;
                document.getElementById("outfits").checked = true;
                document.getElementById("bundles").checked = true;
                document.getElementById("wraps").checked = true;
                document.getElementById("emotes").checked = true;
                document.getElementById("pickaxes").checked = true;
                document.getElementById("backblings").checked = true;
                document.getElementById("gliders").checked = true;
                document.getElementById("shoes").checked = true;
                document.getElementById("wheels").checked = true;
                document.getElementById("boosters").checked = true;
                document.getElementById("microphones").checked = true;
                document.getElementById("guitars").checked = true;
                document.getElementById("basses").checked = true;
                document.getElementById("drums").checked = true;
                document.getElementById("keyboards").checked = true;
            } else if (document.getElementById("all").checked) {
                document.getElementById("jamtracks").checked = true;
                document.getElementById("outfits").checked = true;
                document.getElementById("bundles").checked = true;
                document.getElementById("wraps").checked = true;
                document.getElementById("emotes").checked = true;
                document.getElementById("pickaxes").checked = true;
                document.getElementById("backblings").checked = true;
                document.getElementById("gliders").checked = true;
                document.getElementById("shoes").checked = true;
                document.getElementById("wheels").checked = true;
                document.getElementById("boosters").checked = true;
                document.getElementById("microphones").checked = true;
                document.getElementById("guitars").checked = true;
                document.getElementById("basses").checked = true;
                document.getElementById("drums").checked = true;
                document.getElementById("keyboards").checked = true;
            }

            // Outfits
            if (document.getElementById("outfits").checked == true || allChecked == true) {
                let h1Outfit = document.createElement("h1");
                h1Outfit.innerHTML = "Outfits";
                LargestOutfitsDiv.setAttribute("id", "LargestOutfitsDiv");
                LargestOutfitsDiv.appendChild(h1Outfit);

                let addedOutfits = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("brItems") && api.data.entries[i].brItems[0].type.value == "outfit" && !api.data.entries[i].hasOwnProperty("bundle")) {
                        let outfitData = api.data.entries[i].brItems[0];
                        let outfitImgSrc = outfitData.images.icon;

                        if (!addedOutfits.has(outfitImgSrc)) {
                            addedOutfits.add(outfitImgSrc);

                            let OutfitDiv = document.createElement("div");
                            OutfitDiv.style.backgroundImage = setBundleBackground(api.data.entries[i].brItems[0].rarity.value);
                            OutfitDiv.setAttribute("id", "OutfitDiv");

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");

                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            let imgOutfit = document.createElement("img");
                            imgOutfit.setAttribute("class", "OutfitImg");
                            imgOutfit.setAttribute("draggable", "false");
                            imgOutfit.src = outfitImgSrc;

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].brItems[0].name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "110pt";

                            OutfitDiv.appendChild(imgOutfit);
                            OutfitDiv.appendChild(name);
                            OutfitDiv.appendChild(price);
                            LargestOutfitsDiv.appendChild(OutfitDiv);
                        }
                    }
                }
                if (addedOutfits.size > 0) {
                    ShopDiv.appendChild(LargestOutfitsDiv);
                }
            }

            // Bundles
            if (document.getElementById("bundles").checked === true || allChecked === true) {
                var h1Bundle = document.createElement("h1");
                h1Bundle.innerHTML = "Bundles";

                let LargestBundlesDiv = document.createElement("div");
                LargestBundlesDiv.setAttribute("id", "LargestBundlesDiv");
                LargestBundlesDiv.appendChild(h1Bundle);

                let addedBundles = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("bundle")) {
                        let bundleImageSrc = api.data.entries[i].bundle.image;

                        if (!addedBundles.has(bundleImageSrc)) {
                            addedBundles.add(bundleImageSrc);

                            let BundlesDiv = document.createElement("div");
                            BundlesDiv.setAttribute("id", "BundlesDiv");

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");

                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            if (api.data.entries[i].hasOwnProperty("brItems") && api.data.entries[i].brItems[0].hasOwnProperty("rarity")) {
                                BundlesDiv.style.backgroundImage = setBundleBackground(api.data.entries[i].brItems[0].rarity.value);
                            }

                            if (api.data.entries[i].hasOwnProperty("cars") && api.data.entries[i].cars[0].hasOwnProperty("rarity")) {
                                BundlesDiv.style.backgroundImage = setBundleBackground(api.data.entries[i].cars[0].rarity.value);
                            }

                            let imgBundle = document.createElement("img");
                            imgBundle.setAttribute("draggable", "false");
                            imgBundle.setAttribute("class", "BundleImg");
                            imgBundle.src = bundleImageSrc;

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].bundle.name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "-5pt";

                            BundlesDiv.appendChild(imgBundle);
                            BundlesDiv.appendChild(name);
                            BundlesDiv.appendChild(price);
                            LargestBundlesDiv.appendChild(BundlesDiv);
                        }
                    }
                }
                if (addedBundles.size > 0) {
                    ShopDiv.appendChild(LargestBundlesDiv);
                }
            }

            // Wraps
            if (document.getElementById("wraps").checked || allChecked) {
                var h1Wrap = document.createElement("h1");
                h1Wrap.innerHTML = "Wraps";
                LargestWrapsDiv.setAttribute("id", "LargestWrapsDiv");
                LargestWrapsDiv.appendChild(h1Wrap);

                let addedWraps = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("brItems") && api.data.entries[i].brItems[0].type.value === "wrap" && !api.data.entries[i].hasOwnProperty("bundle")) {
                        let wrapImageSrc = "";

                        if (!api.data.entries[i].brItems[0].images.hasOwnProperty("featured")) {
                            wrapImageSrc = api.data.entries[i].brItems[0].images.icon;
                        } else {
                            wrapImageSrc = api.data.entries[i].brItems[0].images.featured;
                        }

                        if (!addedWraps.has(wrapImageSrc)) {
                            addedWraps.add(wrapImageSrc);

                            let WrapDiv = document.createElement("div");
                            WrapDiv.setAttribute("id", "WrapDiv");

                            if (api.data.entries[i].brItems[0].hasOwnProperty("rarity")) {
                                WrapDiv.style.backgroundImage = setBundleBackground(api.data.entries[i].brItems[0].rarity.value);
                            }

                            let imgWrap = document.createElement("img");
                            imgWrap.setAttribute("class", "WrapImg");
                            imgWrap.setAttribute("draggable", "false");
                            imgWrap.src = wrapImageSrc;

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");
                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].brItems[0].name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "115pt";

                            WrapDiv.appendChild(imgWrap);
                            WrapDiv.appendChild(name);
                            WrapDiv.appendChild(price);
                            LargestWrapsDiv.appendChild(WrapDiv);
                        }
                    }
                }
                if (addedWraps.size > 0) {
                    ShopDiv.appendChild(LargestWrapsDiv);
                }
            }

            // Emotes
            if (document.getElementById("emotes").checked || allChecked) {
                var h1Emote = document.createElement("h1");
                h1Emote.innerHTML = "Emotes";
                LargestEmotesDiv.setAttribute("id", "LargestEmotesDiv");
                LargestEmotesDiv.appendChild(h1Emote);

                let addedEmotes = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("brItems") && api.data.entries[i].brItems[0].type.value === "emote" && !api.data.entries[i].hasOwnProperty("bundle")) {
                        let emoteImageSrc = "";

                        if (!api.data.entries[i].brItems[0].images.hasOwnProperty("featured")) {
                            emoteImageSrc = api.data.entries[i].brItems[0].images.icon;
                        } else {
                            emoteImageSrc = api.data.entries[i].brItems[0].images.featured;
                        }

                        if (!addedEmotes.has(emoteImageSrc)) {
                            addedEmotes.add(emoteImageSrc);

                            let EmoteDiv = document.createElement("div");
                            EmoteDiv.setAttribute("id", "EmoteDiv");

                            if (api.data.entries[i].brItems[0].hasOwnProperty("rarity")) {
                                EmoteDiv.style.backgroundImage = setBundleBackground(api.data.entries[i].brItems[0].rarity.value);
                            }

                            let imgEmote = document.createElement("img");
                            imgEmote.setAttribute("class", "EmoteImg");
                            imgEmote.setAttribute("draggable", "false");
                            imgEmote.src = emoteImageSrc;

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");
                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].brItems[0].name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "115pt";

                            EmoteDiv.appendChild(imgEmote);
                            EmoteDiv.appendChild(name);
                            EmoteDiv.appendChild(price);
                            LargestEmotesDiv.appendChild(EmoteDiv);
                        }
                    }
                }
                if (addedEmotes.size > 0) {
                    ShopDiv.appendChild(LargestEmotesDiv);
                }
            }

            // Pickaxes
            if (document.getElementById("pickaxes").checked || allChecked) {
                var h1Pickaxe = document.createElement("h1");
                h1Pickaxe.innerHTML = "Pickaxes";
                LargestPickaxesDiv.setAttribute("id", "LargestPickaxesDiv");
                LargestPickaxesDiv.appendChild(h1Pickaxe);

                let addedPickaxes = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("brItems") && api.data.entries[i].brItems[0].type.value === "pickaxe" && !api.data.entries[i].hasOwnProperty("bundle")) {
                        let pickaxeImageSrc = "";

                        if (!api.data.entries[i].brItems[0].images.hasOwnProperty("featured")) {
                            pickaxeImageSrc = api.data.entries[i].brItems[0].images.icon;
                        } else {
                            pickaxeImageSrc = api.data.entries[i].brItems[0].images.featured;
                        }

                        if (!addedPickaxes.has(pickaxeImageSrc)) {
                            addedPickaxes.add(pickaxeImageSrc);

                            let PickaxeDiv = document.createElement("div");
                            PickaxeDiv.setAttribute("id", "PickaxeDiv");

                            if (api.data.entries[i].brItems[0].hasOwnProperty("rarity")) {
                                PickaxeDiv.style.backgroundImage = setBundleBackground(api.data.entries[i].brItems[0].rarity.value);
                            }

                            let imgPickaxe = document.createElement("img");
                            imgPickaxe.setAttribute("class", "PickaxeImg");
                            imgPickaxe.setAttribute("draggable", "false");
                            imgPickaxe.src = pickaxeImageSrc;

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");
                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].brItems[0].name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "115pt";

                            PickaxeDiv.appendChild(imgPickaxe);
                            PickaxeDiv.appendChild(name);
                            PickaxeDiv.appendChild(price);
                            LargestPickaxesDiv.appendChild(PickaxeDiv);
                        }
                    }
                }
                if (addedPickaxes.size > 0) {
                    ShopDiv.appendChild(LargestPickaxesDiv);
                }
            }

            // Backblings
            if (document.getElementById("backblings").checked || allChecked) {
                var h1Backbling = document.createElement("h1");
                h1Backbling.innerHTML = "Backblings";
                LargestBackblingstDiv.setAttribute("id", "LargestBackblingsDiv");
                LargestBackblingstDiv.appendChild(h1Backbling);

                let addedBackblings = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("brItems") && api.data.entries[i].brItems[0].type.value === "backpack" && !api.data.entries[i].hasOwnProperty("bundle")) {
                        let backblingImageSrc = "";

                        if (!api.data.entries[i].brItems[0].images.hasOwnProperty("featured")) {
                            backblingImageSrc = api.data.entries[i].brItems[0].images.icon;
                        } else {
                            backblingImageSrc = api.data.entries[i].brItems[0].images.featured;
                        }

                        if (!addedBackblings.has(backblingImageSrc)) {
                            addedBackblings.add(backblingImageSrc);

                            let BackblingDiv = document.createElement("div");
                            BackblingDiv.setAttribute("id", "BackblingDiv");

                            if (api.data.entries[i].brItems[0].hasOwnProperty("rarity")) {
                                BackblingDiv.style.backgroundImage = setBundleBackground(api.data.entries[i].brItems[0].rarity.value);
                            }

                            let imgBackbling = document.createElement("img");
                            imgBackbling.setAttribute("class", "BackblingImg");
                            imgBackbling.setAttribute("draggable", "false");
                            imgBackbling.src = backblingImageSrc;

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");
                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].brItems[0].name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "115pt";

                            BackblingDiv.appendChild(imgBackbling);
                            BackblingDiv.appendChild(name);
                            BackblingDiv.appendChild(price);
                            LargestBackblingstDiv.appendChild(BackblingDiv);
                        }
                    }
                }
                if (addedBackblings.size > 0) {
                    ShopDiv.appendChild(LargestBackblingstDiv);
                }
            }

            // Gliders
            if (document.getElementById("gliders").checked || allChecked) {
                var h1Glider = document.createElement("h1");
                h1Glider.innerHTML = "Gliders";
                LargestGlidersDiv.setAttribute("id", "LargestGlidersDiv");
                LargestGlidersDiv.appendChild(h1Glider);

                let addedGliders = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("brItems") && api.data.entries[i].brItems[0].type.value === "glider" && !api.data.entries[i].hasOwnProperty("bundle")) {
                        let gliderImageSrc = "";

                        if (!api.data.entries[i].brItems[0].images.hasOwnProperty("featured")) {
                            gliderImageSrc = api.data.entries[i].brItems[0].images.icon;
                        } else {
                            gliderImageSrc = api.data.entries[i].brItems[0].images.featured;
                        }

                        if (!addedGliders.has(gliderImageSrc)) {
                            addedGliders.add(gliderImageSrc);

                            let GliderDiv = document.createElement("div");
                            GliderDiv.setAttribute("id", "GliderDiv");

                            if (api.data.entries[i].brItems[0].hasOwnProperty("rarity")) {
                                GliderDiv.style.backgroundImage = setBundleBackground(api.data.entries[i].brItems[0].rarity.value);
                            }

                            let imgGlider = document.createElement("img");
                            imgGlider.setAttribute("class", "GliderImg");
                            imgGlider.setAttribute("draggable", "false");
                            imgGlider.src = gliderImageSrc;

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");
                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].brItems[0].name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "115pt";

                            GliderDiv.appendChild(imgGlider);
                            GliderDiv.appendChild(name);
                            GliderDiv.appendChild(price);
                            LargestGlidersDiv.appendChild(GliderDiv);
                        }
                    }
                }
                if (addedGliders.size > 0) {
                    ShopDiv.appendChild(LargestGlidersDiv);
                }
            }

            // Shoes
            if (document.getElementById("shoes").checked || allChecked) {
                var h1Shoes = document.createElement("h1");
                h1Shoes.innerHTML = "Shoes";
                LargestShoesDiv.setAttribute("id", "LargestShoesDiv");
                LargestShoesDiv.appendChild(h1Shoes);

                let addedShoes = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("brItems") && api.data.entries[i].brItems[0].type.value === "shoe" && !api.data.entries[i].hasOwnProperty("bundle")) {
                        let shoeImageSrc = "";

                        if (!api.data.entries[i].brItems[0].images.hasOwnProperty("featured")) {
                            shoeImageSrc = api.data.entries[i].brItems[0].images.icon;
                        } else {
                            shoeImageSrc = api.data.entries[i].brItems[0].images.featured;
                        }

                        if (!addedShoes.has(shoeImageSrc)) {
                            addedShoes.add(shoeImageSrc);

                            let ShoesDiv = document.createElement("div");
                            ShoesDiv.setAttribute("id", "ShoesDiv");

                            if (api.data.entries[i].brItems[0].hasOwnProperty("rarity")) {
                                ShoesDiv.style.backgroundImage = setBundleBackground(api.data.entries[i].brItems[0].rarity.value);
                            }

                            let imgShoes = document.createElement("img");
                            imgShoes.setAttribute("class", "ShoesImg");
                            imgShoes.setAttribute("draggable", "false");
                            imgShoes.src = shoeImageSrc;

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");
                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].brItems[0].name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "100pt";

                            ShoesDiv.appendChild(imgShoes);
                            ShoesDiv.appendChild(name);
                            ShoesDiv.appendChild(price);
                            LargestShoesDiv.appendChild(ShoesDiv);
                        }
                    }
                }
                if (addedShoes.size > 0) {
                    ShopDiv.appendChild(LargestShoesDiv);
                }
            }

            // Wheels
            if (document.getElementById("wheels").checked || allChecked) {
                var h1Wheels = document.createElement("h1");
                h1Wheels.innerHTML = "Wheels";
                LargestWheelsDiv.setAttribute("id", "LargestWheelsDiv");
                LargestWheelsDiv.appendChild(h1Wheels);

                let addedWheels = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("cars") && api.data.entries[i].cars[0].type.value === "wheel" && !api.data.entries[i].hasOwnProperty("bundle")) {
                        let wheelImageSrc = api.data.entries[i].cars[0].images.large;

                        if (!addedWheels.has(wheelImageSrc)) {
                            addedWheels.add(wheelImageSrc);

                            let WheelsDiv = document.createElement("div");
                            WheelsDiv.setAttribute("id", "WheelsDiv");

                            if (api.data.entries[i].cars[0].hasOwnProperty("rarity")) {
                                WheelsDiv.style.backgroundImage = setBundleBackground(api.data.entries[i].cars[0].rarity.value);
                            }

                            let imgWheels = document.createElement("img");
                            imgWheels.setAttribute("class", "WheelsImg");
                            imgWheels.setAttribute("draggable", "false");
                            imgWheels.src = wheelImageSrc;

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");
                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].cars[0].name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "100pt";

                            WheelsDiv.appendChild(imgWheels);
                            WheelsDiv.appendChild(name);
                            WheelsDiv.appendChild(price);
                            LargestWheelsDiv.appendChild(WheelsDiv);
                        }
                    }
                }
                if (addedWheels.size > 0) {
                    ShopDiv.appendChild(LargestWheelsDiv);
                }
            }

            // Boosters
            if (document.getElementById("boosters").checked || allChecked) {
                var h1Boosters = document.createElement("h1");
                h1Boosters.innerHTML = "Boosters";
                LargestBoostersDiv.setAttribute("id", "LargestBoostersDiv");
                LargestBoostersDiv.appendChild(h1Boosters);

                let addedBoosters = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("cars") && api.data.entries[i].cars[0].type.value === "booster" && !api.data.entries[i].hasOwnProperty("bundle")) {
                        let boosterImageSrc = api.data.entries[i].cars[0].images.large;

                        if (!addedBoosters.has(boosterImageSrc)) {
                            addedBoosters.add(boosterImageSrc);

                            let BoostersDiv = document.createElement("div");
                            BoostersDiv.setAttribute("id", "BoostersDiv");

                            if (api.data.entries[i].cars[0].hasOwnProperty("rarity")) {
                                BoostersDiv.style.backgroundImage = setBundleBackground(api.data.entries[i].cars[0].rarity.value);
                            }

                            let imgBoosters = document.createElement("img");
                            imgBoosters.setAttribute("class", "BoostersImg");
                            imgBoosters.setAttribute("draggable", "false");
                            imgBoosters.src = boosterImageSrc;

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");
                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].cars[0].name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "100pt";

                            BoostersDiv.appendChild(imgBoosters);
                            BoostersDiv.appendChild(name);
                            BoostersDiv.appendChild(price);
                            LargestBoostersDiv.appendChild(BoostersDiv);
                        }
                    }
                }
                if (addedBoosters.size > 0) {
                    ShopDiv.appendChild(LargestBoostersDiv);
                }
            }

            // Microphones
            if (document.getElementById("microphones").checked || allChecked) {
                var h1Microphone = document.createElement("h1");
                h1Microphone.innerHTML = "Microphones";
                LargestMicrophonesDiv.setAttribute("id", "LargestMicrophonesDiv");
                LargestMicrophonesDiv.appendChild(h1Microphone);

                let addedMicrophones = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("instruments") && api.data.entries[i].instruments[0].type.value === "mic" && !api.data.entries[i].hasOwnProperty("bundle")) {
                        let microphoneImageSrc = api.data.entries[i].instruments[0].images.large;

                        if (!addedMicrophones.has(microphoneImageSrc)) {
                            addedMicrophones.add(microphoneImageSrc);

                            let MicrophoneDiv = document.createElement("div");
                            MicrophoneDiv.setAttribute("id", "MicrophoneDiv");

                            if (api.data.entries[i].instruments[0].hasOwnProperty("rarity")) {
                                MicrophoneDiv.style.backgroundImage = setBundleBackground(api.data.entries[i].instruments[0].rarity.value);
                            }

                            let imgMicrophone = document.createElement("img");
                            imgMicrophone.setAttribute("class", "MicrophoneImg");
                            imgMicrophone.setAttribute("draggable", "false");
                            imgMicrophone.src = microphoneImageSrc;

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");
                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].instruments[0].name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "115pt";

                            MicrophoneDiv.appendChild(imgMicrophone);
                            MicrophoneDiv.appendChild(name);
                            MicrophoneDiv.appendChild(price);
                            LargestMicrophonesDiv.appendChild(MicrophoneDiv);
                        }
                    }
                }
                if (addedMicrophones.size > 0) {
                    ShopDiv.appendChild(LargestMicrophonesDiv);
                }
            }

            // Guitars
            if (document.getElementById("guitars").checked || allChecked) {
                var h1Guitar = document.createElement("h1");
                h1Guitar.innerHTML = "Guitars";
                LargestGuitarsDiv.setAttribute("id", "LargestGuitarsDiv");
                LargestGuitarsDiv.appendChild(h1Guitar);

                let addedGuitars = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("instruments") && api.data.entries[i].instruments[0].type.value == "guitar" && !api.data.entries[i].hasOwnProperty("bundle")) {
                        let guitarData = api.data.entries[i].instruments[0];
                        let guitarImgSrc = guitarData.images.large;

                        if (!addedGuitars.has(guitarImgSrc)) {
                            addedGuitars.add(guitarImgSrc);

                            let GuitarDiv = document.createElement("div");
                            GuitarDiv.setAttribute("id", "GuitarDiv");

                            if (api.data.entries[i].hasOwnProperty("instruments")) {
                                GuitarDiv.style.backgroundImage = setBundleBackground(guitarData.rarity.value);
                            }

                            let imgGuitar = document.createElement("img");
                            imgGuitar.setAttribute("class", "GuitarImg");
                            imgGuitar.setAttribute("draggable", "false");
                            imgGuitar.src = guitarImgSrc;

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");
                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].instruments[0].name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "101pt";

                            GuitarDiv.appendChild(imgGuitar);
                            GuitarDiv.appendChild(name);
                            GuitarDiv.appendChild(price);
                            LargestGuitarsDiv.appendChild(GuitarDiv);
                        }
                    }
                }
                if (addedGuitars.size > 0) {
                    ShopDiv.appendChild(LargestGuitarsDiv);
                }
            }

            // Basses
            if (document.getElementById("basses").checked || allChecked) {
                let h1Bass = document.createElement("h1");
                h1Bass.innerHTML = "Basses";
                let LargestBassesDiv = document.createElement("div");
                LargestBassesDiv.setAttribute("id", "LargestBassesDiv");
                LargestBassesDiv.appendChild(h1Bass);

                let addedBasses = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("instruments") && api.data.entries[i].instruments[0].type.value === "bass" && !api.data.entries[i].hasOwnProperty("bundle")) {
                        let bassData = api.data.entries[i].instruments[0];
                        let bassImgSrc = bassData.images.large;

                        if (!addedBasses.has(bassImgSrc)) {
                            addedBasses.add(bassImgSrc);

                            let BassDiv = document.createElement("div");
                            BassDiv.setAttribute("id", "BassDiv");

                            if (bassData.hasOwnProperty("rarity")) {
                                BassDiv.style.backgroundImage = setBundleBackground(bassData.rarity.value);
                            }

                            let imgBass = document.createElement("img");
                            imgBass.setAttribute("class", "BassImg");
                            imgBass.setAttribute("draggable", "false");
                            imgBass.src = bassImgSrc;

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");
                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].instruments[0].name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "112pt";

                            BassDiv.appendChild(imgBass);
                            BassDiv.appendChild(name);
                            BassDiv.appendChild(price);
                            LargestBassesDiv.appendChild(BassDiv);
                        }
                    }
                }
                if (addedBasses.size > 0) {
                    ShopDiv.appendChild(LargestBassesDiv);
                }
            }

            // Drums
            if (document.getElementById("drums").checked || allChecked) {
                var h1Drum = document.createElement("h1");
                h1Drum.innerHTML = "Drums";
                LargestDrumsDiv.setAttribute("id", "LargestDrumsDiv");
                LargestDrumsDiv.appendChild(h1Drum);

                let addedDrums = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("instruments") && api.data.entries[i].instruments[0].type.value == "drum" && !api.data.entries[i].hasOwnProperty("bundle")) {
                        let drumData = api.data.entries[i].instruments[0];
                        let drumImgSrc = drumData.images.large;

                        if (!addedDrums.has(drumImgSrc)) {
                            addedDrums.add(drumImgSrc);

                            let DrumDiv = document.createElement("div");
                            DrumDiv.setAttribute("id", "DrumDiv");

                            if (api.data.entries[i].hasOwnProperty("instruments")) {
                                DrumDiv.style.backgroundImage = setBundleBackground(drumData.rarity.value);
                            }

                            let imgDrum = document.createElement("img");
                            imgDrum.setAttribute("class", "DrumImg");
                            imgDrum.setAttribute("draggable", "false");
                            imgDrum.src = drumImgSrc;

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");
                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].instruments[0].name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "112pt";

                            DrumDiv.appendChild(imgDrum);
                            DrumDiv.appendChild(name);
                            DrumDiv.appendChild(price);
                            LargestDrumsDiv.appendChild(DrumDiv);
                        }
                    }
                }
                if (addedDrums.size > 0) {
                    ShopDiv.appendChild(LargestDrumsDiv);
                }
            }

            // Keyboards
            if (document.getElementById("keyboards").checked || allChecked) {
                var h1Keyboards = document.createElement("h1");
                h1Keyboards.innerHTML = "Keyboards";
                LargestKeyboardsDiv.setAttribute("id", "LargestKeyboardsDiv");
                LargestKeyboardsDiv.appendChild(h1Keyboards);

                let addedKeyboards = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].hasOwnProperty("instruments") && api.data.entries[i].instruments[0].type.value == "keyboard" && !api.data.entries[i].hasOwnProperty("bundle")) {
                        let keyboardData = api.data.entries[i].instruments[0];
                        let keyboardImgSrc = keyboardData.images.large;

                        if (!addedKeyboards.has(keyboardImgSrc)) {
                            addedKeyboards.add(keyboardImgSrc);

                            let KeyboardDiv = document.createElement("div");
                            KeyboardDiv.setAttribute("id", "KeyboardDiv");

                            if (api.data.entries[i].hasOwnProperty("instruments")) {
                                KeyboardDiv.style.backgroundImage = setBundleBackground(keyboardData.rarity.value);
                            }

                            let imgKeyboard = document.createElement("img");
                            imgKeyboard.setAttribute("class", "KeyboardImg");
                            imgKeyboard.setAttribute("draggable", "false");
                            imgKeyboard.src = keyboardImgSrc;

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");
                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            price.innerHTML = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].instruments[0].name).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "112pt";

                            KeyboardDiv.appendChild(imgKeyboard);
                            KeyboardDiv.appendChild(name);
                            KeyboardDiv.appendChild(price);
                            LargestKeyboardsDiv.appendChild(KeyboardDiv);
                        }
                    }
                }
                if (addedKeyboards.size > 0) {
                    ShopDiv.appendChild(LargestKeyboardsDiv);
                }
            }

            // Jam Tracks (ez most került ide a végére)
            if (document.getElementById("jamtracks").checked === true || allChecked === true) {
                // Jam Tracks
                var h1Jam = document.createElement("h1");
                h1Jam.innerHTML = "Jam Tracks";

                let LargestJamTrackDiv = document.createElement("div");
                LargestJamTrackDiv.setAttribute("id", "LargestJamTracksDiv");
                LargestJamTrackDiv.appendChild(h1Jam);

                let addedJamTracks = new Set();

                for (let i = 0; i < api.data.entries.length; i++) {
                    if (api.data.entries[i].layout.name === "Jam Tracks") {
                        let albumArtSrc = api.data.entries[i].tracks[0].albumArt;

                        if (!addedJamTracks.has(albumArtSrc)) {
                            addedJamTracks.add(albumArtSrc);

                            let JamTrackDiv = document.createElement("div");
                            JamTrackDiv.style.backgroundImage = setBundleBackground("jamTrack");
                            JamTrackDiv.setAttribute("id", "JamTrackDiv");

                            let imgJamTrack = document.createElement("img");
                            imgJamTrack.setAttribute("class", "JamTrackImg");
                            imgJamTrack.setAttribute("draggable", "false");
                            imgJamTrack.src = albumArtSrc;

                            let price = document.createElement("p");
                            price.setAttribute("class", "priceLabel");
                            let vbuckIcon = document.createElement("img");
                            vbuckIcon.setAttribute("class", "vbuckImage");
                            vbuckIcon.setAttribute("draggable", "false");
                            vbuckIcon.src = api.data.vbuckIcon;

                            let finalPrice = api.data.entries[i].finalPrice;
                            price.appendChild(vbuckIcon);
                            price.innerHTML += finalPrice;

                            let name = document.createElement("p");
                            name.setAttribute("class", "nameLabel");
                            name.innerHTML = (api.data.entries[i].tracks[0].title).toUpperCase();
                            name.style.width = "110pt";
                            name.style.marginTop = "-10pt";

                            JamTrackDiv.appendChild(imgJamTrack);
                            JamTrackDiv.appendChild(name);
                            JamTrackDiv.appendChild(price);
                            LargestJamTrackDiv.appendChild(JamTrackDiv);
                        }
                    }
                }
                if (addedJamTracks.size > 0) {
                    ShopDiv.appendChild(LargestJamTrackDiv);
                }
            }
        })
        .catch((error) => {
            console.log(error);
        });
}

window.onload = filterShop();