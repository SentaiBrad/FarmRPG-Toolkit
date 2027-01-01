// ==UserScript==
// @name         FarmRPG Toolkit
// @namespace    farmrpg-userscript
// @version      1.65.5
// @description  Adds helpful info and shortcuts to Farm RPG's own pages: gifts and XP, meal effects, item uses, crops, Flea Market, Temple, mastery, mining and more. It never plays for you. Settings: My Settings > FarmRPG Toolkit.
// @author       SentaiBrad
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAW0ElEQVR42u2beXRVVbbuf2vtfZJz0oeEBOmVToh0tkgJ4wCiVRFQ4gU7sHnPe8t7S1/VqCt1y6G3QKHstUbVe9fr9VWVJbaANFqogGhih2LRKwgJjRASQjrSnZyTc/Ze8/2xdyB0GhBK7xhvjbFGMvbeZ+/1zfmtOeeacy34/+3sNhFRIqJFxBIRu7i42J42bZoFaEC199mzZ+vi4mK7/Rn/N+q/M2iruLjYPtkzWmsCgQBJSUlorb/pXZbfz4ow7DMNvKSkxFJKOYDrX9PAAGAoMKS2tvbcmpqa/MbGxoxoNJoMEAwG45mZmU05OTnV+fn5e4CvgC+AUv9dABQXF9vhcNgopcwPSgC+drRSygUcEUkGwo7jTFmzZk1448aNg8rKyqyysjLKy8upqamhpaWFeDwOQCAQIC0tjdzcXHr27MmAAQMYMHCgGTF8+M5YLPZBcnLym8D7SqnWdlYARiklPwS6Wx3+7yEiD6xdu3b73LlzJRwOS0pKigACOEDC785Jesf7kpycLFdccYXMnj1bPv74410iMldE+p7o26fb1HfUulJKGRHJAX757rvv3vXSSy91Wbp0Kc3NzQYwgO7Rs6caMWKEGjF8OOcPGkSvnj3okp1NKBQCIBaLcehQA+UVFWzfsYPNW7awadMm2bd3r7S/IyUlRU+ZMoVbbrmladKkSX8EnlBKVc2ePVvPmTNH/q5sOEbrt27atGnfbbfd1j6IBOCee9558vNf/EKK33tPWpsa5dgWE5Fmv0fl+NbW0iwfffCB3DtrlgwYOFB8m5IA5MYbb5TPP/+8SkR+eibZ0Fnwtv83V0QWPvXUU5KZmdkO3Fxy6WXywgsvSLS56TCY/a7I2mZX3jmUkMV1CXmtzpFXauJH9dfqHFlcl5C3DyXk02ZH9jlHhBFvjchrr74qP7piTDsjEikpKTJv3jwRkb+KSI+OYztrU0BEbKWUIyIX7969+7V77rmn39tvv+0AVv8BA9S/P/AAt86cAUpTZWBHi0ONq4ijQSm0CJYxKEtDqkL5OhMDtIC4LkZrXKVAhCQMuVoYkGbTw3924cKFPPjQQ2zbulUAd9y4cfZ//Mf/2T948JBblFIfto/xjAugA/hrSopLFtx2+22p+/btcwD7Z3ffzSNz55KelUV5Ar6MuDSIB9pWoI0BEUi2kFRQMVDr16FeeQWcBHLTLcilo5AUUBGgzQWlMFrjCIgIWcowJEXTN0kRi0T49wcf5HdPP43ruk5eXp79/PPPxwsLC29VSi04FSGoUwRftGTJkoUzZ860Wltb3dzcXOvZZ/+L668vIgKsbXSoEhsLsBEwBtGetgmA2l+HWvEW+vUFJG9cR9cAKKWoaTPEho3AFE1HCqcgffM8P9ACyrigNQ4KF+iqXC5Nt8jU8M4773DnnXdSWVlpbNtWzz//vJoxY8btSqkXOisEdQrgC5csWfLmDTfcoB3HkYEDB+olS5ZQUFDAjlaHL+IWCRRJynN6YgNpQAz0unWo1xdgrXyb9OpK8nIyyDunK6mhZABaY3GqD9RQXdtIc04+zsSrkWk3Yi69HFJ8QTjeaBMCGqEg4FKQarN7926KiorYvHmzAZg/f76eOXPmjZ1lgvo2a6+UckXkwuLi4o8KCwtDsVhMhg4dqlesWEH37t1Z2+ywy7UJKC+4FxGwgJYmrLfeQL2+gKSN68hWLt165NGlSyZJtoUxBtd4AZ2lFVpbJFyX+vomDlZWU+9A27ALkaJpmClFSFY2OB5jBIgL9NEOP8qwqa+vp7CwkLVr1xrLsli6dKmZPHnyBN8mWH6AdmoCEBE9Z84c5syZk7Vr1671Y8eO7VtZWen279/f+uDDD+l+zjl82ORQbmyCyot0ADAGQpqkGTeQsnwpeb26k9cth/TUINoYHGOQtjYkEce4rr8usFCBACoYxNYK0RbN0Taqq+qoLj9A69gJtL3+V3DV4SEroE2gm3YZl2HRcOgQ4XCYLVu2mOzsbF1SUnJw2LBhFyqlDoiIOln4rDqh/cUTJ04sWr16tZOdnW1/8skaBg8+/zD4kPL8kgfehTQLtXYz6f8wkZFDziU92cZ1HFwjoDVEWghMLiIYnogKhrwRxGLE1nxI/PVXITUVjMFSCitg0+oYNmwqpfHFN5CJV0CTC9pzCRqI+UIYn2Gxd+8+Ro26jKqqKueyyy6zi4uLV6enp090HOekLNDfAv7mJ554omj16tWOUsr+05//zODB5/N58wnA4we8AVAL5tM1oElPDtDWFsc1gh82Im1xkgqG03DJaN6pqOTtffupHn4xSSMvRuJtKKVQgBGhLZYgxdbkpyWjXn3BE1aHeM8AQQUHjMWaJoc+fXrz0ssvY9m2vXbtWufhhx++0nGcf/GxWJ0SgB/iiohkbdy48akHH3zQAPquf/5npl53HbtaE+w1NukaLAWB9o5ghywCX9eStHI5+T3yMK5zGNARGQkWwt6vtvHwXf+Duf94B6Ub1x+xH0ctmcF1HPJ65BH8YDWBHeXYKRYBzOHvWgrSNewXmx2RBBPGj+dXv/oVgPXYY4+Zjz/++GER6ebJVHRnGKD9+TLrySef7BaJREyfPn31448+SsQx7HRsMiwIagh17OKSGgL7zSVkNdSQmZWG65oTzzERLK1JS88gPSMD27K8OOEEzXWF9LRUsmNNWEteIzUIITFHfTuoIcuCPa5NY8Jlzm9+w+AhQ1QikTCPPvpoJvAbP0xX3ygAX/tGRPJXr15994IFCwSwfvvbeaSlp7OrzRCyFBka0o7tyRZpbQKLXyM/L9vX6AmliwMMKCjgmZUlPPvehwy7bBSugNYnNklKDN265aKWvU5qc4K0oE2akuPGkGopdschKTmZJx5/HMB66623zLJly+4QkXO11u6xLDg2drZ8n/+P8+fPz3Bd1xl54YX2TTfdRJNjcLVNtjpqGrarCZ1i0bRkOfaGtXQdNQw34aCOxWMMKpRCvPhdAlUHODcpCYBEIkFb2XZUMMXzIh3BK3Acl5z8HJLWbMYsXkT27TfjRsxhY9jRojtiUZ9wueaaaxg7dqz66KOP3Oeffz543XXX/UxE7i0pKdF0MF2qo/aVUohI0rp167aFw+FzI5GIvPTSS/qWW25hX8zB0faJKW0MOllT/eRTqESCgXu3or7cDKEUP9A/BlEsirS1YXyKaKUgKRkVCh1PG6WgLQb9BrKzYBTxaJRuDzyASRhQx89gAbRx6Ru0WL58OZMnT5ZAIKBWrVp1MBwOD1BKNftY5VgGaH/JOXbVqlXnRSIR07t3bz116lQcEYKWhT6Z07Q0uHDerH/1BnH7NFRH9SvFUXRITUOlZXCU/sR42m9/TuSIMJTGRKP0bn9/QsDWJ6Cirw9tETfCj6++msGDB6uvvvrKXbVqVX44HL4aeB0vVHOOsgElJSXtIyxauXKlKKVMUVERKSkpxB2XNEuRojlxV97fkCuEEu7RhkUpSCSQlmakqdHrDYeQhnqk8ZDXG+q9a+33W5ohET9KaBoItkYJiRz1zRP1NA0J18UOBLjhhhsAZMWKFRKJRIo6EOVoGzBu3DhXRKxPP/103N/+9jclIvraa69FRAhohaU7ubbSmtb2L2iNtDRhXxEmaeoNEEjyfJtS4Drg5wRJSgLL9jRuDCTiJN55g8S7K1DpGYflGLS1xywt37qKMX4SefLkyTz00EN6y5Ytas2aNWNFJKSUirZPA90hcytAvw0bNvSPRqN0795dX3LJJSilsLVG+1roTD9W+7pnb+zLx2CnpmCnpWEnJ2H36Ik9eqzXe/fxrqWnYYdC2JePQfftf0IWdLbbvsaGDh1K//79teu6smnTph7AkI72z+7wbgMMKy0ttQD3wgsvtFJTUzHGfGPevlPNdaGtDV57wTNcTgJu/Sfo5jMxGvXuWRYkEnDfXO833zHd6bougUCASy65hNLSUnf79u02MAJY3475WGQFZWVlADJixAjfwJ+BFLxSHriMLM9g/uRa6D8Iqiqhugq694Ip0zy3lpHpPavUmUjfATBy5EgASktLMcYUHBcHlJSUAFBbW3tueXk5AIMGDTqzyUTtuT/yz4EfhWH5EujVF0Ih+LgYrr+ZnSUf8rvln7J54Y00NDQBPaABIAkqIzDkx6f9+YJ+YfvQARg5eOIvCvqFJ/zy5w+8WNAv/LQN8MwzzwhATU1Nfk1NDYDq0aOHr7wzVJEy4rm6a6fDwQPw2YcwcLAngA1r2ZpxDjP/vJp4PHFWk7quaxQwbNVbnzwBDNcAixYtMlprGhsbM1paWgDIzs4+cwJQ2gtmrhgH+d1g2QLfTYgnGG0xd87vzzr4E7QZh92gbdtEo9GkRMIbRDAYPNUZ52lYDCjxXZX44VUcQskwdhx8/D40HYLsLL8uLLSmpLKtuvF7qWx9x9qgHAl1lXW4SzyARC3QNhKzIJ4EOuBp/eIJcNkEz+d4KUFqp92F+dPHh9+ak9mDX9780lkBvO6rt1la8sTxAnAch2AwmAgEAsTjcdra2r4FuAvK5nBy36mF5k+gaTWh6z6A1ojv1uLo7n+Csg89utvWUWsIAKq+v9qmDTB79mz14IMPSkZGRnNqaiqRSISGhoajXMlRGleWB95EofEdqFsATe9DvBYE7IEdIiIFJEqhrvToFUvHpVhdCLjsexGABgiHwxogNzf3YG5uLoBUVFQcLQBxvRErCxIHofJh+GIY7Lgeahd6DLAtCNjQpqDV7xEFCe3da+8Bv3e89n0yIBwOA5Cfn7+nV69ebNu2jdLSjhpzPeCmBap+D1V/gLZqb01ld6hviXtEs+rYKXPy2XT4dz8AI7itf//+rFy5Um3evNl3g9pzYw3LYd+9ENnhAQ/YR4M+rUjNk2uXrDhKCe27YOoaK7j/P8d942+nX3k/wwdcedz1p1+ZQV1jxalNgQ4Zki2DBg0ygLV+/Tpao1Esqw3Z+3PYPhmiOzzgSoE4HJMTPnXwNrRGYXe5S6/8lu/PBnQwSztHjhy5Ozk5mfLy/WbDhi9AHEzVH7xQ1rJ84N9tL4Lgga+pg82lUN8Et1xdSsA2f2/8L2s/2pPi4mJbKZUYNWpUyUUXXSRKKfPmGwtApSNZ03xln5mwWFmwtwK274GE48VIk8Y0s/Cx9YwdWUdm2lmNCN28bjlfAvcCtx62AeFwWPyIcOnVV19955o1a/Ti1xfz0LzHSe7xL8ihRSjOxMoQyvZAZa1HqpRkKOjvLQnSQxGeue8LKg/CrnI/v6Lg/L7wxMuDWf5R/il/zgrVseXLL9xZs2ZZjz/++M1KqVe/3HmkaNpxOdyOrnjixInloVBI796z1yx/cykqLYybMhxcORL4nA71FXy12wevIRSEoQO9vybhBYvllbBzn2dmtIKC8yAn5/jcamfb9h07xbIs66qrrqoF3mlnwXF1AaWU+OXk6OWXX/7C5MmTUUqZp558zMu09pp70uJFZ+Y82qN89SEvJZAcgKH9ITkJjOOB318Juys8UwMw5DzIygYTP2ECuJOpCGUmTpzIlVde+ZpSqsGf6nKyypDxV3/P3nbbbRFAf7Z2nSxdshidPRk3Yzw47imxoN3V7dwL1fVe2KA1XNAPkoNHwFdVw64Kz8m4Bgb1gWwfvA54iaLT3c12xx13JID/7U91c9LKkFLKGGMspVRFYWHhc1OnTtWAe9+v/41oNAp9/xOxQr5KVaddXcUB2F99BNz5fSElFcSnfUMDlO3z7icc6HsOdO3q37e9lXTjaXrJ0aNH6+nTp7+slCr1i77m22qD4pfIHpk1a1ZdcnKyLi3bZWb/5n6slIE4PZ/2WWB3Cnxjo0frpIAHrk836NLF86bK8sBt3+uxwnEhNwt6d/e9rfLm/vavjysYdbrd9dOfRoHZ7UXfby2O+hLSSqmaUaNG/fq+++7TgHn6d7/n3VXvEDjnLpy8Oz1OqsA3RhhOAkp9g+YayEiF3uccAYeCneUdsuM2DOjVHh777vIAHGo6/RTh5aNH/0Epta9D0ffb9we019Mty/rjfffdt2L06NG26xpn5q238/XXu7D7/V/c7EknFYKIZ7T2HYDWmGf0EOjX07vebhcO1kJtg0d9x/WonxT0C0QWtDRD+UGPPeb0Y68/t+8t7vQGicPFKmNUUlLSHc8999yBLl262AcPVpspU66jvr4O6/xlHYRgH7YJ4gc6rRHP3QVsiDvQNRsyMrylg/bZsfeAJxzHZ0d+rr/u8rW9p/JIhex0M/OFE2YY4KRbafU3uQ8R0UqpqoKCgmnz589PWJbFF198aQoLC6mvb8Q6/684Xf+nN7nbOetX4fcfPJLatzT0zO+wKNRQVQvRNu+eMdAzz/+5/5pDDR71A5bHDn9D2Sm3t997yfqm7fX6W3yo68cGn1xzzTUz/vKXv2iAtWs/NxMmjGfPnj3Y/f+I0+cPCCFwXJRl0RbT1DZ6Ls9xITMN0lJ97SvP9VXV+TVVAylByMnywhPl06iixjeC4gkhlKROlwFuZxZD3yQExxfCwhkzZtw+f/58bVmW2rRpsxk7ZgzvrlqB3f0e1NC/4aSNB+NSXWtIuBaWZSGiyM3yweDVZRubj9gG10BOpufu2rUfjXpuz7YUrlhkZlhYlpzV1WBnhfDCzJkzb1q2bJmTm5ur91dUOIXXTOb++39NVBdgX/Ae0u9VIno4Ju4Sj7lYWshK9/aOKv+YUH2TOlL5VpCd7sUV4hdXG1psXGOhEBIxl6ygi1iZ358AjhHCa5MmTbqquLi4csyYMbbjOM7DDz8ml186jGXLlqK63Mj5kzYxYsobZPaeRDCYSrJ2Ie6gxIArNLcKWisETcDWpIQUGEGJgGOoq3NIxFwMQXL6XkXOpQtRWZO+/7R4ByGUiMio4uLi5+bNm/fjRx55hM2bv3CmTi2yJowPq3v+1y+YfO21DO89BaiH+pW49auR1g24rXuJxg5hHME1QjDZG4RxQXQmJqk3qX1GcMElE8jv9xOw8jBARcXPfhh1AV8IllKqXCn1E2PM3RMnTpz95JNP5i5dupT33i9x3nu/xLrggiGqqOh6Jk/5B4aNuImkLjf5HxQuv7gSJ1pLIh7B0mBlpIKVA5yDhcW5/rc2bdnGW2/+F4uXvE5NZYLMtPwzLoDvcmRG+75VRKQX8G9Lly6948UXX0xZvnw5iUSi3fqqQYP664suuogRIy5i0KAh9OzVh6zsXEKhECLQGo3S2FBPZcU+ykq3sWnjetavX8+2r3a0H5CgZ/4QKzMt73RyggO27irZecYrQ+2+tZ0NwN0i8vupU6f+0/vvv3/jqlWreq5evZoNGzawY8dO2bFjp/vKKwsOC10pVFIg4O0ATyQw5nCc3v7XAtTw4cOtK6+8kprKWHT951tDP7hzg36s0H5srgyYJSLzxo8ff1VTU9O1n3322ZjNmzf33r59u11WVsb+/fupra0lEonQ5hdDlVKkpaWSk5Nz+NjcoEGDGD58eMWll176SU5Ozhu//tffXgdbp/0gD076U6F9E6JSSjUCi4BFIpJy1VVXDQGGO44zpKKi4tyDBw/mNzU1pcdisYBfiE2kpaW15OXlVXfv3v3rYDC4DdgEbFNKtQAU9AsXng0jqM7W0VlAL1q0iOnTp7snOjYbDAaJRCIKIDU1VWKx2Al3oyxcuNCaNm0aTz767KN/+eOCe09xKAbI3LqrpOXvKoATnS8EdElJCTU1NTJ9+nRzgrW5Wrhwoe7atavyK1XS8XRoQb/wNcDyU/z851t3lVz2d2fAKQqHzh56LOgXXgwUdfL1bcAVW3eVrPump/4fguwd9jzyyqcAAAAASUVORK5CYII=
// @license      MIT
// @homepageURL  https://github.com/SentaiBrad/FarmRPG-Toolkit
// @updateURL    https://raw.githubusercontent.com/SentaiBrad/FarmRPG-Toolkit/main/farmrpg-toolkit.user.js
// @downloadURL  https://raw.githubusercontent.com/SentaiBrad/FarmRPG-Toolkit/main/farmrpg-toolkit.user.js
// @match        https://farmrpg.com/*
// @match        https://www.farmrpg.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

// Built file: edit src/ and run  python -I tools/build-userscript.py
// Features and how the Toolkit treats the game: README.md on GitHub (SentaiBrad/FarmRPG-Toolkit).

(() => {
  'use strict';
  const VERSION = '1.65.5';
  const BUILD_CHECK = "built 2027-01-01: node --check ok, ESLint 0 errors, 0 warnings";
const DATA_BUILT = "2027-01-01";
const ITEMS = {"11":["Peppers","8301.png"],"12":["Pepper Seeds","seeds_peppers.png"],"13":["Eggplant","eggplant.png"],"14":["Eggplant Seeds","seeds_eggplants.png"],"15":["Tomato","8290.png"],"16":["Tomato Seeds","seeds_tomato.png"],"17":["Drum","7718.PNG"],"18":["Worms","7758.png"],"19":["Carrot","8391.PNG"],"20":["Carrot Seeds","seeds_carrots.png"],"21":["Board","5885.png"],"22":["Iron","5779.PNG"],"23":["Bucket","8263.PNG?1"],"24":["Yellow Perch","yellowperch.png"],"25":["Largemouth Bass","7736.PNG"],"26":["Eggs","5720.PNG"],"27":["Peas","8259.PNG"],"28":["Pea Seeds","seeds_peas.png"],"29":["Cucumber","5805.png"],"30":["Cucumber Seeds","seeds_cucumber.png"],"31":["Radish","radish.png?1"],"32":["Radish Seeds","seeds_radish.png"],"33":["Onion","8317.png"],"34":["Onion Seeds","seeds_onions.png"],"35":["Wood","6143.PNG"],"36":["Wooden Plank","5733.PNG"],"37":["Wooden Box","5736.PNG"],"38":["Nails","5860.png"],"39":["Crappie","7735.PNG"],"40":["Stone","6174.PNG"],"41":["Aquamarine","6146.PNG"],"42":["Feathers","feathers.png"],"43":["Mushroom","mushroom.png"],"44":["Apple","8297.png"],"45":["Fish Bones","7747.PNG"],"46":["Hops","8248n.png"],"47":["Hops Seeds","seeds_hops.png"],"48":["Potato","potato.png"],"49":["Potato Seeds","seeds_potato.png"],"50":["Leek","8291.png"],"51":["Leek Seeds","seeds_leek.png"],"52":["Fern Leaf","fern.png"],"53":["Purple Flower","flower.png"],"54":["Amethyst","amethyst.png"],"55":["Sturdy Box","5812.PNG"],"56":["Green Chromis","7828.PNG"],"57":["Blue Crab","7825.PNG"],"58":["Small Prawn","7826.PNG"],"59":["Watermelon","8293.png"],"60":["Watermelon Seeds","seeds_watermelon.png"],"61":["Orange","orange.png"],"62":["Lemon","8251.PNG"],"63":["Trout","trout.png"],"64":["Corn Seeds","seeds_corn.png"],"65":["Corn","8288.png"],"66":["Cabbage Seeds","seeds_cabbage.png"],"67":["Cabbage","8319-3.png?1"],"68":["Pumpkin Seeds","seeds_pumpkin.png"],"69":["Pumpkin","8294.png"],"70":["Wheat Seeds","seeds_wheet.png"],"71":["Wheat","8249.png"],"72":["Wooden Barrel","5829.PNG"],"73":["Purple Parchment","5755.PNG"],"74":["Green Parchment","greenparchment.png"],"75":["Mushroom Paste","5691.png"],"76":["Unpolished Shimmer Stone","5782.PNG"],"77":["Shimmer Stone","5711.PNG"],"78":["Glass Orb","5708.PNG"],"79":["Looking Glass","5865.png"],"80":["Lemon Quartz","5798.png"],"81":["White Parchment","whiteparchment.png"],"82":["Green Diary","greenbook.png"],"83":["Purple Diary","purplebook.png"],"84":["Orange Juice","orangejuice.png"],"85":["Milk","8382.PNG"],"86":["Lemonade","lemonade.png"],"87":["Bone Fish","7741.PNG"],"88":["Sunfish","7802.png"],"89":["Blue Catfish","7842.PNG"],"90":["Blue Shell","7875.PNG"],"91":["Acorn","5759.PNG"],"92":["Sweet Root","5685.png"],"93":["Unpolished Ruby","5992.png"],"94":["Ruby","6071.PNG"],"95":["Iron Ring","ironring.png"],"96":["Ruby Ring","rubyring.png"],"97":["Clam Shell","7820.png"],"98":["Starfish","7821.png"],"99":["Clownfish","7832.PNG"],"100":["Pearl","7876.PNG"],"101":["Conch Shell","7904.png"],"102":["Shimmer Quartz","5707.PNG"],"103":["Coal","coal.png"],"104":["Black Powder","powder.png"],"105":["Bottle Rocket","6123.png"],"106":["Explosive","6124.png"],"107":["Catfish","redcatfish.png"],"108":["Arrowhead","5910.png"],"109":["Hide","5986.PNG"],"110":["Leather","5987.PNG"],"111":["Bird Egg","6067.PNG"],"112":["Grape Juice","grapejuice.png"],"113":["Bone","6033.PNG"],"114":["Marlin","7816.png"],"115":["Puffer","pufferfix.png"],"116":["Old Boot","7848.PNG"],"117":["Glass Bottle","7727.PNG?1"],"118":["Leather Diary","5754.PNG"],"119":["Jellyfish","7808.png"],"120":["Grapes","8272.PNG"],"121":["Wine","wine.png"],"122":["Coin Purse","5945.PNG"],"123":["Ancient Coin","6019.PNG"],"124":["Lemon Quartz Ring","lemonring.png"],"125":["Aquamarine Ring","aquaring.png"],"126":["Amethyst Necklace","8016.png"],"127":["Wooden Shield","5822.PNG"],"128":["Straw","5908.png"],"129":["Broom","5717.PNG"],"130":["Iron Cup","ironcup.png"],"131":["Bluegill","7722.PNG"],"132":["Carp","7737.PNG"],"133":["Blue Sea Bass","7818.png"],"134":["Stingray","7831.PNG"],"135":["MIAB","7756.png"],"136":["Mussel","7785.png"],"137":["Steak","steak.png"],"138":["Green Jellyfish","7787.png"],"139":["Skipjack","7790.png"],"140":["Giant Squid","7726.PNG"],"141":["Shrimp","7844.PNG"],"142":["Unpolished Emerald","uemerald.png"],"143":["Emerald","emerald.png"],"144":["Carbon Sphere","carbonsphere.png"],"145":["Steel","6150.png"],"146":["Emerald Ring","greenring.png"],"147":["Runestone 01","rs1.png"],"148":["Runestone 02","rs2.png"],"149":["Runestone 03","rs3.png"],"150":["Runestone 04","rs4.png"],"151":["Runestone 05","rs5.png"],"152":["Runestone 06","rs6.png"],"153":["Runestone 07","rs7.png"],"154":["Runestone 08","rs8.png"],"155":["Runestone 09","rs9.png"],"156":["Runestone 10","rs10.png"],"157":["Gold Peppers","8301g.png?1"],"158":["Gold Pepper Seeds","seeds_gpeppers.png"],"159":["Gold Carrot","8391g.png"],"160":["Gold Carrot Seeds","seeds_gcarrots.png"],"161":["Gold Peas","8259g.png"],"162":["Gold Pea Seeds","seeds_gpeas.png"],"163":["Twine","6172-1.png"],"164":["Horn","6111.PNG"],"165":["Horn Canteen","5969.PNG"],"166":["Leather Bag","6175.PNG"],"167":["Sturdy Shield","5847.png"],"168":["Strange Letter","7852.png"],"169":["Inferno Sphere","6017.png"],"170":["Antler","5922.png"],"171":["Blue Feathers","5963.png"],"172":["Gold Feather","5996.png"],"173":["Flier","7843.png"],"174":["Ruby Fish","7838.png?1"],"175":["Diamond","7999.png"],"176":["Magicite","7963.png"],"177":["Moonstone","8014.png"],"178":["Emberstone","8166.png"],"179":["Prism Shard","8072.png"],"180":["Book of Schemas","7922.png"],"181":["Book of Knots","5835.png"],"182":["Book of Flora","7587.png"],"183":["Book of Clues","6979.png"],"184":["Book of Maps","7583.png"],"185":["Iced Tea","tea.png"],"186":["Cheese","8279.png"],"187":["3-leaf Clover","8250.PNG"],"188":["4-leaf Clover","fourleaf.png"],"189":["Gold Cucumber","5805g.png?1"],"190":["Gold Cucumber Seeds","seeds_gcucumber.png"],"191":["Grubs","7745.png"],"192":["Minnows","7749.png"],"193":["Rope","5624.png"],"194":["Fishing Net","7748.png"],"195":["Mystic Ring","8038.png"],"196":["Pearl Necklace","pearlnecklace.png"],"197":["Steak Kabob","8898.png"],"198":["Mackerel","5768.png"],"199":["Globber","5766.png"],"200":["Blue Tiger Fish","5772.png"],"201":["Fluorifish","5771.png"],"202":["Sandstone","5197.png"],"203":["Green Dye","greendye.png"],"204":["Green Shield","greenshield.png"],"205":["Red Starfish","8814.png?1"],"206":["Seahorse","8819.png"],"207":["Octopus","octopus.png"],"208":["Book of Time","7574.png"],"209":["Book of Skill","7792.png"],"210":["Book of Insects","7578.png"],"211":["Magic Conch Shell","mcs.png"],"212":["Dice","4848.png"],"213":["Pocket Watch","4887.png"],"214":["Wooden Mask","4880.png"],"215":["Cogwheel","7211.png"],"216":["Magnifying Glass","7210.png"],"217":["Horseshoe","6956.png"],"219":["Model Ship","4925.png"],"220":["Lava Sphere","5249.png"],"221":["Runestone 11","rs11.png?1"],"222":["Runestone 12","rs12.png"],"223":["Runestone 13","rs13.png"],"224":["Runestone 14","rs14.png?1"],"225":["Runestone 15","rs15.png"],"226":["Runestone 16","rs16.png?1"],"227":["Runestone 17","rs17.png"],"228":["Runestone 18","rs18.png?1"],"229":["Runestone 19","rs19.png?1"],"230":["Runestone 20","rs20.png"],"231":["Torch Fish","5147-2.png"],"232":["Flamejack","5162-2.png"],"233":["Redgill","5182-2.png"],"234":["Flarefin","5230-2.png"],"235":["Strange Ring","onering.png"],"236":["Hammer","hammer.png?2"],"237":["Axe","5875.png?1"],"238":["Shovel","5853.png?1"],"239":["Leather Waterskin","5563.png"],"240":["Wizard Hat","4798.png"],"241":["Shark Tooth","sharktooth.png"],"242":["Bacon","bacon.png"],"243":["Spectacles","5392.png"],"244":["Amber","6675.png"],"245":["Eye Patch","4920.png"],"246":["Pirate Flag","4924.png"],"247":["Captains Log","4868.png"],"248":["Shimmer Topaz","8055.png"],"249":["Shimmer Ring","shimmertopazring.png"],"250":["Honey","jarofhoney.png"],"251":["Small Spring","5633.png"],"252":["Treasure Chest","4917.png"],"253":["Piece of Heart","poh.png"],"254":["Cotton","8311.png"],"255":["Cotton Seeds","seeds_cotton.png"],"256":["Broccoli","8757.png"],"257":["Broccoli Seeds","seeds_broccoli.png"],"258":["Pirate Bandana","4903.png"],"259":["Freaky Picture","5592.png"],"260":["Ladder","5629.png"],"261":["Dragon Skull","7212.png"],"262":["Gold Eggplant","geggplant.png?1"],"263":["Unpolished Jade","ujade.png"],"264":["Jade","jade.png"],"265":["Jade Charm","jadecharm.png"],"266":["Skull Coin","7286.png"],"267":["Diving Helmet","fishing_70_t.png"],"268":["Shinefish","fishing_112_t.png"],"269":["Large Clam Shell","fishing_74_t.png"],"270":["Gold Crab","fishing_102_t.png"],"271":["Goldfish","fishing_118_t.png"],"272":["Wooden Pipe","4910.png?1"],"273":["Small Flute","5255.png?1"],"274":["Sealed Letter","7475.png?1"],"275":["Feed","8299.png"],"276":["Flour","5763.png"],"277":["Gummy Worms","gworm.png"],"279":["Lima Bean","limabean.png?1"],"280":["Teapot","teapot.png"],"281":["Gold Leaf","8774.png"],"282":["Shiny Beetle","beetle.png"],"283":["Horned Beetle","hbeetle.png"],"284":["Snail","snail.png"],"285":["Caterpillar","caterpillar.png"],"286":["Fire Ant","fireant.png"],"287":["Giant Centipede","giantcent.png"],"288":["Carved Owl","carvedowl.png"],"289":["Pine Cone","pinecone2.png"],"290":["Carved Rhino","carvedrhino.png"],"291":["Carved Camel","carvedcamel.png"],"292":["Carved Rabbit","carvedrabbit.png"],"293":["Carved Squirrel","carvedsquirrel.png"],"294":["Carved Bear","carvedbear.png"],"295":["Carved Moose","carvedmoose.png"],"296":["Carved Warthog","carvedwh.png"],"297":["Winged Amulet","7422.png"],"298":["Buddystone","buddystone.png"],"299":["Wooden Sword","sword2.png"],"300":["Sturdy Sword","8927.png?1"],"301":["Fancy Pipe","7275.png?1"],"302":["Slimestone","5655.png"],"303":["Oak","6695.png"],"304":["Salt Rock","saltrock.png"],"305":["Salt","salt.png"],"306":["Swordfish","4899.png"],"307":["Barracuda","7486.png"],"308":["Sea Catfish","7477.png"],"309":["Plumbfish","7754.png"],"310":["Spiral Shell","7878.png"],"311":["Serpent Eel","7817.png"],"312":["Ruby Coral","coral.png"],"313":["Tribal Mask","ForestIcons_19_t.png"],"314":["Blue Gel","ForestIcons_34_t.png"],"315":["Compass","4919.png"],"316":["Garnet Ring","garnetring.png"],"317":["Garnet","8008.png"],"318":["Unpolished Garnet","8030.png"],"319":["Red Berries","ForestIcons_46_t.png"],"320":["Striped Feather","6005.png"],"321":["Thorns","ForestIcons_15_t.png"],"322":["Sour Root","ForestIcons_11_t.png"],"323":["Raptor Claw","raptor.png"],"324":["Tribal Staff","3972.png"],"325":["Mystical Staff","5273.png?1"],"326":["Scissors","scissors.png"],"327":["Seeing Stone","5557.png?4"],"328":["Wagon Wheel","wheel.png"],"329":["Gift Basket 01","giftbasket.png"],"330":["Grab Bag 01","4497.png"],"331":["Small Key","basickey.png"],"332":["Small Chest 01","4493.png"],"333":["Small Chest 02","4493.png"],"334":["Grab Bag 02","4497.png"],"335":["Square Key","7179.png"],"336":["Medium Chest 01","8574.png"],"337":["Medium Chest 02","8574.png"],"338":["Magna Quartz","magnaquartz.png"],"339":["Small Screw","9380.png"],"340":["Magna Core","9376.png"],"341":["Flywheel","9387.png"],"342":["Small Gear","9388.png"],"343":["Flame Orb","7405.png"],"344":["Present 01","7447.png"],"345":["Strange Gem","5167.png"],"346":["Large Chest 01","LC-1.png?1"],"347":["Treasure Key","7148.png"],"348":["Fancy Box","4238.png"],"349":["Herbs","5686.png"],"350":["Green Cloak","ForestIcons_54_t.png"],"351":["Gouda","4601.png"],"352":["Gold Eggplant Seeds","seeds_geggplants.png"],"353":["Energy Core","parts_026.png"],"354":["Wax Candle","candle.png"],"355":["Jack-o-lantern","pumpkin_t_05.png"],"356":["Chattering Teeth","jaw_t_01.png?1"],"357":["Witch Hat","hat_t_02.png"],"358":["Candy","candy_t_09.png"],"359":["Lollipop","candy_t_08.png"],"360":["Treat Bag 01","bag_t_03.png"],"361":["Candy Corn","candycorn.png"],"362":["Spider","spiderbutcutererr.png"],"363":["Large Chest 02","LC-2.png?1"],"364":["Treat Bag 02","bag_t_03.png"],"365":["Ring of Renthisj","5466.png"],"366":["Skeleton Key","skelkey.png"],"367":["Hockey Mask","hockeymask.png"],"368":["Lantern","lantern.png?1"],"369":["R.O.A.S.","rat_t_01.png"],"370":["Taffy","candy_t_11.png"],"371":["Egyptian Necklace","egyptian1.png"],"372":["Treat Bag 03","bag_t_03.png"],"373":["Sunflower","sunflower.png"],"374":["Sunflower Seeds","seeds_sunflower.png"],"375":["Popcorn","popcorn.png"],"376":["Ruby Scorpion","4514.png"],"377":["Cornucopia 01","cornucopia.png"],"378":["Water Lily","3258.png"],"379":["Apple Cider","8984.png"],"380":["Rubber Duckie","ducky.png"],"381":["Backstabbing Dagger","9078.png"],"382":["Grasshopper","3315.png"],"383":["Cyclops Spider","4080.png"],"384":["Dragonfly","fishing_64_t.png"],"385":["Paper Receipt","7611.png"],"386":["Trident of Poseidon","trident.png"],"387":["Sand","am_t_01.png"],"388":["Hourglass","4241.png"],"389":["Orange Gecko","3493.png"],"390":["Seaweed","fishing_75_t.png"],"391":["Cooked Turkey","5742.png"],"392":["Steel Wire","wire.png"],"393":["Fancy Guitar","3857.png?1"],"394":["Raptor Egg","raptoregg.png"],"395":["Mushroom Spores","seeds_mushroom.png"],"396":["Grab Bag 03","4497.png"],"397":["Grab Bag 04","4497.png"],"398":["Grab Bag 05","4497.png"],"399":["Christmas Present 01","7468.png"],"400":["Cid's Stone Ale","ale.png"],"401":["Candy Cane","cr_t_05.png"],"402":["Orange Ornament","cr_t_03_d.png"],"403":["Green Ornament","cr_t_03_c.png"],"404":["Red Ornament","cr_t_03.png"],"405":["Yellow Ornament","cr_t_03_e.png"],"406":["Blue Ornament","cr_t_03_f.png"],"407":["Purple Ornament","cr_t_03_b.png"],"408":["Christmas Tree","cr_t_06_b.png?1"],"409":["Pine Tree","cr_t_06.png"],"410":["Pine Seeds","seeds_pine.png"],"411":["Snowman","cr_t_08.png"],"412":["Snowball","cr_t_07.png"],"413":["Santa Hat","cr_t_04.png"],"414":["Green Scarf","scarf.png"],"415":["Gingerbread Man","4_sm.png"],"416":["Star","29_sm.png"],"417":["Mistletoe","mistletoe.png"],"418":["Milk and Cookies","25_sm.png"],"419":["Christmas Stocking","18_sm.png"],"420":["Teddy Bear","17_sm.png"],"421":["Mittens","15_sm.png"],"422":["Bag of Presents 01","12_sm.png"],"423":["Gingerbread House","10_sm.png"],"424":["Christmas Sweater","9_sm.png"],"425":["Hot Cocoa","5_sm.png"],"426":["Candy Roll","14_sm.png"],"427":["Yarn","pt_t_07.png"],"428":["Snow Globe","21_sm.png"],"429":["Christmas Present 02","7468.png"],"430":["Christmas Present 03","7468.png"],"431":["Christmas Present 04","7468.png"],"432":["Christmas Present 05","7468.png"],"433":["Christmas Present 06","7468.png"],"434":["Christmas Present 07","7468.png"],"435":["Christmas Present 08","7468.png"],"436":["Christmas Present 09","7468.png"],"437":["Christmas Present 10","7468.png"],"438":["Christmas Present 11","7468.png"],"439":["Christmas Present 12","7468.png"],"440":["Dasher","dasher.png"],"441":["Dancer","dancer.png"],"442":["Prancer","prancer.png"],"443":["Vixen","vixen.png"],"444":["Comet","comet.png"],"445":["Cupid","cupid.png"],"446":["Donner","donner.png"],"447":["Blitzen","blitzen.png"],"448":["Rudolph","rudolph.png"],"449":["Beet Seeds","seeds_beet.png"],"450":["Beet","2850.png"],"451":["Holiday Candles","11_sm.png"],"452":["Fireworks","petard.png"],"453":["Grab Bag 06","4497.png"],"454":["100 Gold","goldpouch2.png"],"455":["Wooden Bow","4764.png"],"456":["Sturdy Bow","4765.png"],"457":["Gold Trout","goldtrout.png?1"],"458":["Gold Catfish","goldcatfish.png"],"459":["Gold Coral","goldcoral.png"],"460":["Gold Drum","golddrum.png"],"461":["Goldfin","goldfin.png"],"462":["Gold Flier","goldflier.png"],"463":["Goldgill","goldgill.png"],"464":["Goldray","goldray.png"],"465":["Gold Sea Bass","goldseabass.png"],"466":["Goldjack","goldjack.png?1"],"467":["Gold Boot","gboot.png?1"],"468":["Lucky Rabbit Foot","4289.png"],"469":["Tower Key","7140.png"],"470":["Opposition Hourglass","hourglass.png"],"471":["Bell","bell.png"],"472":["Star's Treasure Map","starmap1.png"],"473":["Spiked Shell","spikey.png"],"474":["Fancy Drum","drum.png"],"475":["Crab Claw","crabclaw.png"],"476":["Mapping Compass","mappingcompass.png"],"477":["Wishbone Necklace","wishbone.png"],"478":["Sea Dragon","seadragon.png"],"479":["Frog","frog.png"],"481":["Chum","chumbucket.png"],"482":["Mystical Chest 01","4456.png"],"483":["Box of Chocolate 01","l_06_t.png?1"],"484":["Heart Necklace Left Piece","l_02_t_b.PNG"],"485":["Heart Necklace Right Piece","l_02_t_c.PNG"],"486":["Heart Necklace","l_02_t_a.PNG"],"487":["Bouquet of Roses","l_03_t.PNG"],"488":["Valentines Card","card_valentines.png"],"489":["Pink Ribbon","l_05_t.PNG"],"490":["Gift Basket 02","giftbasket.png"],"491":["Grab Bag 07","4497.png"],"492":["Essence of Slime","essense.png"],"493":["Official Share","7896.png"],"494":["Spring Basket 01","springbasket.png"],"495":["Pie","5794.png"],"496":["Strange Mushroom","smush.png"],"497":["Carnevale","2749.png"],"498":["Mealworms","mw.png?1"],"499":["Tea Leaves","5600.png"],"500":["Large Net","lnet.png?3"],"501":["Pot of Gold (Large)","potogold.png"],"502":["Pot of Gold (Medium)","pog2.png"],"503":["Pot of Gold (Small)","pog3.png"],"504":["Gold Shamrock","goldclover.png"],"505":["Mug of Beer","7264.png?1"],"506":["Green Top Hat","greenhat.png"],"507":["Gold Horseshoe","goldhs.png"],"508":["Arnold Palmer","ap.png"],"509":["50 Gold","goldpouch1.png"],"510":["25 Gold","25gold.png"],"511":["10 Gold","10gold.png"],"512":["5 Gold","5gold.png"],"513":["Diary of O'Dynn","pt_t_18.png"],"514":["Bahltruvian Scales","2392.png"],"515":["Odthorin's Charm","8455.png"],"516":["Stones of Gallodor","2606.png"],"517":["Runecube","2099.png"],"518":["Egg 06","egg06.png"],"519":["frank's Basket","fbasket.png"],"520":["Bunny Ears","ears.png"],"521":["Egg 01","egg01.png"],"522":["Egg 02","egg02.png"],"523":["Egg 03","egg03.png"],"524":["Egg 04","egg04.png"],"525":["Egg 05","egg05.png"],"526":["Egg 07","egg07.png"],"527":["Egg 08","egg08.png"],"528":["Egg 09","egg09.png"],"529":["Egg 10","egg10.png"],"530":["Egg 11","egg11.png"],"531":["Egg 12","egg12.png"],"532":["Growth Medallion I","ForestIcons_32_t.png"],"533":["Gold Egg","egg_gold.png"],"534":["Present 02","present02.png"],"535":["Blue Dye","bluedye.png"],"536":["Red Dye","reddye.png"],"537":["Purple Dye","purpledye.png"],"538":["Red Shield","redshield.png"],"539":["Purple Bag","purplebag.png"],"540":["Blue Purse","bluepurse.png"],"541":["Chocolate Bunny","chocobunny.png"],"542":["Headdress of Luna","3911.png"],"543":["Trigon Knot","3179.png"],"544":["Friendship Bracelet","3788.png"],"545":["Peculiar Gem","4255.png"],"546":["Blue Milk","bluemilk.png?2"],"547":["Birthday Present","present03.png"],"548":["Drink Bundle","juices.png"],"549":["Taco","taco.png"],"550":["Piñata","pinata.png"],"551":["Sombrero","sombrero.png"],"552":["Book of Fish","bookoffish.png"],"553":["Runestone 23","5658.png"],"565":["Hot Potato","hotpotato.png"],"566":["Onion Rings","onionrings.png"],"567":["Corn Kabob","cornkabob.png"],"568":["Blue Spritz","bluedrink.png"],"569":["Anglerfish","pirates_76_t.png"],"570":["Purple Butterfly Fish","pirates_77_t.png"],"571":["Pirate Hook","pirates_38_t.png"],"572":["Mystical Chest 02","4456.png"],"573":["Large Chest 03","LC-3.png?1"],"574":["Crab","3296.PNG"],"575":["Green Barracuda","3284.png"],"576":["Mulberry Snapper","3276.png"],"577":["Jumbo Fish","3279.png"],"578":["Speckled Grouper","3281.png"],"579":["Orcafish","3282.png"],"580":["Gold Jelly","goldjelly.png"],"581":["Cutlass","pirates_47_t.png"],"582":["Runestone Necklace","pirates_17_t.png"],"583":["Grab Bag 08","4497.png"],"584":["Tackle Box","7847.png"],"585":["Crossbow","8976.png"],"586":["Peach","peach.png"],"587":["Peach Juice","peachjuice.png"],"588":["Mega Beet Seeds","seeds_mbeet.png"],"589":["Mega Sunflower Seeds","seeds_msunflower.png"],"590":["Pulley","pulley.png"],"591":["Copper Wire","9327.PNG"],"592":["Steel Plate","9313.png"],"593":["Broken Pipe","9389.PNG"],"594":["Wrench","9310.png"],"595":["Small Bolt","9374.PNG"],"596":["Prickly Pear","pricklypear.png"],"597":["Transistor","9319.png"],"598":["Machine Part","9331.PNG"],"599":["Onyx Scorpion","4514b.png"],"600":["Scrap Wire","9398.PNG"],"601":["Scrap Metal","9383.PNG"],"602":["Corn Prize Bag","bagofcorn.png"],"603":["Summer Basket","basket.png"],"604":["Sand Dollar","sanddollar.png?1"],"605":["Clubs","card_clubs.png"],"606":["Diamonds","card_diamonds.png"],"607":["Hearts","card_hearts.png"],"608":["Spades","card_spades.png"],"609":["Growth Medallion II","ForestIcons_32_t.png"],"610":["Backpack","BagsAndBoxes_64_t.png"],"611":["Monster Skull","8617.png"],"612":["Y73841 Blueprint","7793.png"],"613":["Y73841 Detector","9304.png"],"614":["Soap","soap_r.png"],"615":["Canoe","554.png"],"616":["Toilet Paper","bandages_t_01.png"],"617":["Schoolbook","book_t_01.png?1"],"618":["Notebook","pad_t_01.PNG"],"619":["Pencil","pencil_t_01.png"],"620":["Safety Pin","pin_t_01.png"],"621":["Water Bottle","water_t_01.png"],"622":["Whistle","whistle_t_01.PNG"],"623":["Milk Carton","packaging_t_01.PNG"],"624":["Peg Leg","pegleg.png"],"625":["Ashes of Pentagorn","5848.png"],"626":["Dragon Heart","3900.png"],"627":["Magic Mirror","2687.png"],"628":["Machine Press","press.png"],"629":["Corn Oil","cornoil.png"],"630":["Rice","rice.png"],"631":["Rice Seeds","seeds_rice.png"],"632":["Langstaff Crest","langstaff.png"],"633":["Meerif Crest","meerif.png"],"634":["Mushroom Stew","mushroomstew.png"],"635":["Onion Soup","onionsoup.png"],"636":["Fall Basket","fallbasket.png"],"637":["Cooking Pot","2364.png?1"],"638":["Holger's Mushroom Stew","recipe.png"],"639":["George's Onion Soup","recipe.png"],"641":["Bone Broth","bonebroth.png"],"642":["Rosalie's Bone Broth","recipe.png"],"643":["Cat's Meow","fishessensestew.png"],"644":["Quandary Chowder","corngreens.png"],"645":["Sea Pincher Special","crabclawsoup.png"],"646":["Shrimp-a-Plenty","shrimpgreensmix.png"],"647":["Over The Moon","leekmeatcorn.png"],"648":["Thomas's Cat's Meow","recipe.png"],"649":["Jill's Quandary Chowder","recipe.png"],"650":["Vincent's Sea Pincher Special","recipe.png"],"651":["Cecil's Shrimp-a-Plenty","recipe.png"],"652":["Roomba's Over The Moon","recipe.png"],"653":["Fruit Punch","fruitpunch.png"],"654":["Neigh","vegsoup4.png"],"655":["Charles's Neigh","recipe.png"],"656":["Treat Bag 04","bag_t_03.png"],"657":["Spooky Cookies","854.png"],"658":["Gold Potato","gp3.png"],"659":["Butter Churn","churn.png"],"660":["Butter","4431.png"],"661":["Breakfast Boost","eggsandwich.png"],"662":["Lorn's Breakfast Boost","recipe.png"],"663":["Witch's Broom","broom_t_01.png"],"664":["Glass Eyes","eyes_t_01.png"],"665":["Garlic","garlic_t_02.png"],"666":["Witch's Brew","pot_t_01.png"],"667":["Bat Wing","5990.png"],"668":["Runecorn","runecorn.png"],"669":["Fancy Shoe","bshoe2.png"],"670":["Jack-o-key","jkey.png"],"671":["Heart Container","heartcontainer.png?1"],"672":["Pumpkin Pie","ppie.png"],"673":["Lovely Present","lpres.png"],"674":["Christmas Card","card_christmas.png"],"675":["Spoon","2473.png"],"677":["Belt Drive","9347.png"],"678":["Metal Spool","9325.png"],"679":["Spool of Copper","9324.png"],"680":["Energy Coil","9379b.png"],"681":["Control Box","9306b32.png"],"682":["Kill Switch","9311.png"],"683":["Pear Grease","8957.png"],"684":["Power Monitor","9314.png"],"685":["Engine","engine.png?1"],"686":["Keyglobe","keyglobe.png"],"687":["Holiday Wreath","wreath.png?2"],"688":["Frosteye","frosteye.png"],"689":["Crowfish","crowfish.png"],"690":["Bullfish","bullfish.png"],"691":["Glassback","glassback.png"],"692":["Sea Crest","seacrest.png"],"693":["Seeker","seeker.png"],"694":["Stone Jelly","stonejelly.png"],"695":["Gold Sea Crest","goldseacrest.png"],"696":["Ice Shark","iceshark.png"],"697":["Frost Snapper Shell","iceshell.png"],"698":["Bag of Presents 02","12_sm.png"],"699":["Happy Cookies","ccookies.png"],"701":["Water Orb","2324.png?1"],"702":["Zho's Dagger","4773.png"],"703":["Cepathorf's Case","boxes_012.png"],"704":["Frozen Playground Key","frozenkey.png"],"705":["Winter Basket","winterbasket.png?2"],"706":["Frozen Peas","frozenpeas.png"],"707":["Frozen Cabbage","frozencabbage.png"],"708":["Frozen Pine","frozenpine.png"],"709":["Brooch of the Bahltruvian Elite","brooch.png?1"],"710":["Glacierstone","icestone.png"],"712":["Polished Boot","pboot.png"],"713":["Pair of Boots","pboot2.png"],"714":["Bananas","8285.png"],"715":["Box of Chocolate 02","l_06_t.png?1"],"716":["Lovely Cookies","lcookies.png"],"717":["Frost Shield","frostshield.png?1"],"718":["Maduin's Cup","3729.png"],"719":["Serpent of Trym","3320.png"],"720":["Spring Bangle","615.png"],"721":["Inferno Ring","infring2.png"],"722":["Inpergon's Goblet of Growth","3981.png"],"723":["Red Berry Pie","pie1.png?1"],"724":["Rosalie's Red Berry Pie","recipe.png"],"725":["Pie Pan","piepan.png"],"726":["Concord Grape Pie","grapepie.png"],"727":["Rosalie's Concord Grape Pie","recipe.png"],"728":["King Cake","king_cake_new.png"],"729":["Spring Seeds","seeds_spring.png?1"],"730":["Yellow Flowers","yflowers.png"],"731":["Red Flowers","rflowers.png"],"732":["Blue Flowers","bflowers.png"],"733":["White Flowers","wflowers.png"],"734":["Orange Flowers","oflowers.png"],"735":["Peafowl Feather","2599.png?1"],"736":["Fancy Chair","195.png"],"737":["Fancy Pan Flute","1240.png"],"738":["Wooden Table","3826.png"],"739":["Buddy Doll","buddydoll2.png"],"741":["Mega Cotton Seeds","seeds_mcotton.png?1"],"742":["Bouquet of Flowers","bouquet.png?1"],"743":["Step Ladder","211.png"],"745":["Thank You Card","card_thankyou.png"],"746":["Congratulations Card","card_congrats.png"],"747":["Buddy Loves You Card","card_buddylove.png"],"748":["Good Luck Card","card_goodluck.png"],"749":["Clawed Card","card_clawed.png"],"750":["Capy Birthday Card","card_capybirthday.png"],"751":["Buddy Cushion","buddycushion.png"],"752":["Time Egg","timeegg.png"],"753":["Egg Basket","eggbasket.png"],"754":["Potato Battery","potatobattery.png"],"755":["Hickory Omelette","omelet1.png"],"756":["Crunchy Omelette","omelet2.png"],"757":["Mariya's Hickory Omelette","recipe.png"],"758":["Mariya's Crunchy Omelette","recipe.png"],"759":["Steel Vise","199.png"],"760":["Red Trunk","1026.png"],"761":["Borgen Buck","borgenbuck.png"],"762":["Joker","joker.png"],"763":["Piece 23","piece23.png?1"],"764":["Piece 04","piece04.png?1"],"765":["Piece 09","piece09.png?1"],"766":["Stack of Cards","stack_cards.png?2"],"767":["VIP Card","vipcard.png"],"768":["Sturdy Saw","318.png"],"769":["Piece 26","piece26.png?1"],"770":["Piece 11","piece11.png?1"],"771":["Piece 15","piece15.png?1"],"772":["Bag of Spring Seeds","4497.png"],"773":["Magic Lamp","3330.png"],"774":["Fancy Table","193.png?1"],"775":["Pair of Gold Boots","gboots.png?2"],"776":["Ship in a Bottle","shipinabottle.png?3"],"777":["Rune Dice","1931.png"],"778":["Lemon Cream Pie","lemoncreampie.png"],"779":["Holger's Lunch Box","lunchbox2.png?1"],"780":["Baba Gec's Cabbage Stew","recipe.png"],"781":["Cabbage Stew","greensoup.png"],"782":["Pearl Berries","4488.png"],"783":["Honeycomb","6311.png"],"784":["Piece 18","piece18.png?1"],"785":["Ramjoram's Mask","ramjorammask.png"],"786":["Scythe of Dewstar","goldscythe.png"],"787":["Acorn Butter","Acorn_butter.png"],"788":["Red Twine","1621.png"],"789":["Bomb","bomb.png"],"790":["Beatrix's Big Box of Boom","beatrixbox.png?1"],"791":["Blue Star Stomper","bluefireworks.png"],"792":["Moonbreaker","moonbreaker.png"],"793":["Beach Ball","beachball.png?1"],"794":["Anchor","pirates_45_t.png?1"],"795":["Ship Wheel","pirates_63_t.png?1"],"796":["Prism Shell","prismshell.png?1"],"797":["Cave Key","stonekey.png?3"],"798":["Wizard's Second Favorite Feather","magicfeather.png?1"],"800":["Amber Cane","ambercane.png?2"],"801":["We Know Card","card_weknow.png?12"],"802":["You Rock Card","card_yourock.png"],"803":["Yellow Watermelon","yellowwatermelon.png"],"805":["Apple Core","8267.PNG"],"806":["Desk Calendar","calendar_t_01.png"],"807":["Buddy's School Bag","buddybag.png?2"],"808":["Potted Flower","plant_t_01.png"],"809":["Toothbrush","brush_t_01.png"],"810":["Protein Bar","chocolate_t_01.png"],"811":["World Globe","globe.png"],"812":["Keeper Trapper","buddytk.png"],"813":["Sling Blade","8974.png"],"814":["Mark of Knowledge","3966.png"],"815":["Pizza Slice","pizzaslice.png"],"816":["Unusual Gem","unusualgem.png"],"817":["Fancy Violin","finp_618.png?1"],"818":["Unicorn Key","unicornkey.png"],"819":["Event Key","eventkey.png"],"820":["Pickaxe","6687.png?2"],"821":["Esperium","9446.png"],"822":["Briomine","9439.png"],"823":["Calcifite","9441.png"],"824":["Green Halite","9445.png"],"825":["Sunflower Oil","nj_985.png"],"826":["Pine Board","pineboard.png"],"827":["Raffle Ticket","raffleticket.png"],"828":["Expired Ticket","expiredticket.png"],"829":["Apple Basket","applebasket.png?2"],"830":["Apple Pie","applepie2.png"],"831":["Get Well Soon Card","card_gws.png"],"832":["Harpoon","harpoon.png"],"833":["Fuji Apple","fujiapple.png"],"834":["Green Apple","greenapple.png"],"835":["Gold Apple","goldapple2.png"],"837":["Linked Lantern","mlantern.png?1"],"838":["Music Box","809.png"],"839":["Notary Stamp","stamper.png"],"840":["Notary Certificate","7594.png"],"841":["Leather Belt","finp_705.png"],"842":["Nailed Board","finp_607.png"],"843":["Steel Buckle","buckle.png?2"],"844":["Awl","2451.png"],"845":["Wooden Button","707.png"],"846":["Corn Husk Doll","856.png"],"848":["Belt of Commander Uteer","1679.png"],"849":["Bessi Gan Belt","5304.png"],"850":["Velocity Belt","5310.png"],"851":["Belt of Truth","5488.png"],"852":["Jar of Pickles","jarofpickles.png"],"853":["Buddy's Old Pirate Belt","2077.png"],"854":["Bone Fragments","873.PNG"],"855":["Unpolished Aquacite","1525.PNG"],"856":["Cave Mushroom","6475.png"],"857":["Fossilized Print","2125.PNG"],"858":["Broken Memory Belt","5576.png"],"859":["Raptor Wrangler Belt","rwb.png"],"861":["Borgen Bag 01","BagsAndBoxes_59_t.png"],"862":["Spooky Pie","923.png"],"863":["Treat Bag 05","bag_t_03.png"],"864":["VIP Platinum Card","vipcard2.png"],"865":["Spooky Doll","3827.png"],"867":["Steel Soap Belt","soapbelt.png"],"868":["Belt of Menace","s_98.png"],"869":["Utal's Sabre","4902.png"],"870":["QED Cell","battery_t_01.png"],"871":["Captured Ghost","/img/ghost.png"],"872":["QED Pack","149.png"],"873":["Cleaver","876.png"],"874":["Skull-in-the-box","1584.png"],"875":["Hessian's Axe","hessaxe2.png"],"876":["Horseman's Belt","s_08.png"],"877":["Calavera 01","738.png"],"878":["Calavera 02","739.png"],"879":["Bone Pickaxe","boneaxe.png?2"],"880":["Cornucopia 02","cornucopia.png"],"881":["Thankful Notes","2379.png"],"882":["Bread","7200.png"],"883":["Cranberry Juice","cranjuice2.png"],"884":["Void Bag 01","voidbag.png"],"885":["Flying Machine","147.png"],"887":["Mini Time Egg","minitimeegg.png"],"888":["Welcome Card","card_welcome.png"],"889":["Owl Feather","owlfeather.png"],"890":["Duck Feather","duckfeather.png"],"891":["Waffle","1588.png"],"892":["Circuit Breaker Belt","973.png"],"893":["Owl Guard Belt","8708.png"],"894":["Wooden Spear","spear.png"],"895":["Blue Parchment","blueparchment.png"],"896":["Blue Diary","bluediary.png"],"897":["Red Parchment","redparchment.png"],"898":["Red Diary","reddiary.png"],"899":["Blue Twine","bluetwine.png"],"900":["Pitchfork","8322.PNG?1"],"901":["Aquacite","aquacite.png"],"902":["Bird Skull 01","1138.png"],"903":["Fairy Crystal","fairycrystal.png"],"904":["Lapis Lazuli","lapislazuli.png"],"905":["Bone 02","bone2.png"],"906":["Plum Ore","plumore.png"],"907":["Oceanite","oceanite.png"],"908":["Bone 03","bone3.png"],"909":["Purple Mushroom","woodblewit.png"],"910":["Fossilized Frog","1896.PNG"],"911":["Ram Skull 01","1137.png"],"912":["Pyredrop","pyredrop.png"],"913":["Sunstone","sunstone.png"],"914":["Fire Crystal","firecrystal.png"],"915":["Bone 04","bone4.png"],"916":["Orange Calcite","3384.PNG"],"917":["Red Mushrooms","redmushrooms.png"],"918":["Stone Shell","stoneshell.png"],"919":["Fossilized Leaf","2836.png"],"920":["Sol Orb","solorb.png"],"921":["Crystal Pickaxe","crystalpickaxe.png"],"922":["Sturdy Pickaxe","sturdypickaxe.png"],"923":["Embershard","embershard.png"],"924":["Magmastone","magmastone.png"],"925":["Bone 05","bone5.png"],"926":["Unpolished Flarite","uflarite.png"],"927":["Flarite","flarite.png"],"928":["Pitviper Tail","9478.png"],"929":["Brain Fungus","brainfungus.png"],"930":["Runestone 27","rs27.png"],"931":["Fossilized Shell","1672.png"],"932":["Broken Sword","9489.png"],"933":["Re'taw","4696.png"],"934":["Reindeer Headband","horns.png"],"935":["Snowflakes","snowflakes.png"],"936":["Fancy Present","gift_2.png"],"937":["Santa's Travel Belt","487.png"],"938":["Frozen Fishing Net","frozen_net.png"],"939":["Frozen Large Net","frozen_large_net.png"],"940":["Bag of Snowballs","bagofsnowballs.png"],"941":["Snowball Cup","snowcup.png"],"942":["Frozen Squid","frozen_squid.png"],"943":["Frozen Sheepshead","frozen_sheepshead.png"],"944":["Frozen Spyfish","frozen_spy.png"],"945":["Frozen Manta Ray","frozen_ray.png"],"946":["Frozen Boot","frozen_boot.png"],"947":["Frozen Shell","frozen_shell.png"],"948":["Frozen Catfish","frozen_catfish.png"],"949":["Frozen Lobster","frozen_lobster.png"],"950":["Frozen Biter","frozen_biter.png"],"951":["Frozen Bones","frozen_bones.png"],"952":["Frozen Jelly","frozen_jelly.png"],"953":["Frozen Angelfish","frozen_angelfish.png"],"954":["Frozen Starfish","frozen_starfish.png"],"955":["Frozen Wheel","frozen_wheel.png"],"956":["Frozen Skull","frozen_skull.png"],"957":["Frozen Feather","frozen_feather.png"],"958":["Frozen Dagger","frozen_dagger.png"],"959":["Frozen Coin","frozen_coin.png"],"960":["Frozen Crab Claw","frozen_claw.png"],"961":["Frozen Book","frozen_book.png"],"962":["Refined Corn Quartz","cornquartz2.png"],"963":["Frozen Chest 01","frozen_chest.png"],"964":["Frozen Bouquet","frozen_flowers.png?1"],"965":["Frozen Tomato","frozen_tomato.png"],"966":["Frozen Corn","frozen_corn.png"],"967":["Forcepath's Book of Quest Requirements","7581.png"],"968":["Coderanger's Missing Semicolon","semi.png"],"969":["Tenfoo's Lost Sock","sock.png"],"970":["Firestream's Magic Wire","magicwire.png"],"971":["Heart-shaped Gem","3495.png"],"972":["Heart-shaped Box 01","heartshapedbox1.png"],"973":["Boltonic Love Potion 4","lovepotion.png"],"974":["Red Envelope","redletter.png"],"975":["Five Point Mace","5046.png"],"976":["Green Twine","greentwine.png"],"977":["Purple Twine","purpletwine.png"],"978":["Cannon","1096.png"],"979":["Piece 01","piece01.png?1"],"980":["Piece 03","piece03.png?1"],"981":["Piece 22","piece22.png?1"],"982":["Piece 24","piece24.png?1"],"983":["Piece 30","piece30.png?1"],"984":["Lucky Spiral Belt","2059.png"],"985":["Borgen's Dancing Belt","2064.png"],"986":["Boobun's Spray Bottle","spraybottle.png"],"987":["Green Backpack","luckybag.png"],"988":["Shillelagh","irishstick.png"],"989":["Perfect Paint Palette","palette.png"],"992":["Certificate of Pepper Giving","7896.png"],"993":["Certificate of Carrot Giving","7896-orange.png"],"994":["Certificate of Pea Giving","7896-green.png"],"995":["Certificate of Cucumber Giving","7896-green.png"],"996":["Certificate of Eggplant Giving","7896-purple.png"],"997":["Certificate of Radish Giving","7896.png"],"998":["Certificate of Onion Giving","7896-green.png"],"999":["Certificate of Hops Giving","7896-green.png"],"1000":["Certificate of Potato Giving","7896-blue.png"],"1001":["Certificate of Tomato Giving","7896.png"],"1002":["Certificate of Leek Giving","7896-green.png"],"1003":["Certificate of Watermelon Giving","7896-green.png"],"1004":["Certificate of Corn Giving","7896-yellow.png"],"1005":["Certificate of Cabbage Giving","7896-green.png"],"1006":["Certificate of Pine Giving","7896-green.png"],"1007":["Certificate of Pumpkin Giving","7896-orange.png"],"1008":["Certificate of Wheat Giving","7896-yellow.png"],"1009":["Certificate of Broccoli Giving","7896-green.png"],"1010":["Certificate of Cotton Giving","7896-gray.png"],"1011":["Certificate of Sunflower Giving","7896-yellow.png"],"1012":["Certificate of Beet Giving","7896-purple.png"],"1013":["Certificate of Rice Giving","7896-yellow.png"],"1014":["Cursed Effigy Head","Buddyidolhead.png"],"1015":["Cursed Effigy Body","Buddyidolbody.png"],"1016":["Cursed Effigy Hair","Buddyidolhair.png"],"1017":["Cursed Effigy Gem","Buddyidolgem.png"],"1018":["Cursed Effigy","Buddyidol.png"],"1019":["Corn Ball","Cornball.png"],"1021":["Egg of Air","airegg.png"],"1022":["Egg of Chaos","chaosegg.png"],"1023":["Egg of Earth","earthegg.png"],"1024":["Egg of Fire","fireegg.png"],"1025":["Egg of Life","lifeegg.png"],"1026":["Egg of Light","lightegg.png"],"1027":["Egg of Shadow","shadowegg.png"],"1028":["Egg of Space","spaceegg.png"],"1029":["Egg of Ages","timeegg2.png"],"1030":["Egg of Water","wateregg.png"],"1031":["Magical Egg Basket","mageggbasket.png"],"1032":["Magical Chest 01","magicchest01.png"],"1033":["Kite Kite","birdkite.png"],"1034":["Buddy's Sleeping Cap","buddyssleepingcap.png"],"1035":["White Truffle","whitetruffle.png"],"1036":["Black Truffle","blacktruffle.png"],"1037":["Pig Collar","pigcollar.png?1"],"1038":["Egg of Zeal","eggofzeal2.gif"],"1039":["Birthday Surprise Box 03","bsb01.png"],"1040":["Piece of Cake","birthdaycakeslice.png"],"1041":["Red Diamond Fish","reddfish.png"],"1042":["Cricket","cricket.png"],"1043":["Bug Bag 01","bug_bag.png"],"1044":["Lorn Bobblehead","bobble_lorn.png"],"1045":["Piñata Whop Stick","pinata_stick.png"],"1046":["B for Buddies","Buddiescandy.png"],"1047":["Strawberry Good Goods","strawberrycandy.png"],"1048":["Beary Squishies","squishybears.png"],"1049":["Party Hat","partyhat.png"],"1050":["3rd Birthday Card","card_3ears.png"],"1051":["Charles Bobblehead","bobble_charles.png"],"1052":["Jill Bobblehead","bobble_jill.png"],"1053":["Carved Kitty","carved_cat.png"],"1054":["Carved Chicken","carved_chicken.png"],"1055":["Carved Cow","carved_cow.png"],"1056":["Carved Dragon","carved_dragon.png"],"1057":["Carved Fox","carved_fox.png"],"1058":["Carved Mouse","carved_mouse.png"],"1059":["Carved Pig","carved_pig.png"],"1060":["Carved Squisquatch","carved_squisquatch.png"],"1061":["Beatrix Bobblehead","bobble_beatrix.png"],"1062":["Borgen Bobblehead","bobble_borgen.png"],"1063":["Buddy Bobblehead","bobble_buddy.png"],"1064":["CptThomas Bobblehead","bobble_ct.png"],"1065":["Block of Wood","wood_block.png"],"1066":["Handsaw","3149.png"],"1067":["Cecil Bobblehead","bobble_cecil.png"],"1068":["frank Bobblehead","bobble_frank.png"],"1069":["Gary Bobblehead","bobble_gary.png"],"1070":["Geist Bobblehead","bobble_geist.png"],"1071":["George Bobblehead","bobble_george.png"],"1072":["Holger Bobblehead","bobble_holger.png"],"1073":["Mariya Bobblehead","bobble_mariya.png"],"1074":["Mummy Bobblehead","bobble_mummy.png"],"1075":["Ric Ryph Bobblehead","bobble_ric.png"],"1076":["Roomba Bobblehead","bobble_roomba.png"],"1077":["Rosalie Bobblehead","bobble_rosalie.png"],"1078":["Star Bobblehead","bobble_star.png"],"1079":["Thomas Bobblehead","bobble_thomas.png"],"1080":["Vincent Bobblehead","bobble_vincent.png"],"1081":["Supply Voucher","voucher.png"],"1082":["Rosalie's Beach Tote","tote1.png"],"1083":["Sand Shovel","sand_shovel.png"],"1084":["Sand Castle Bucket","sand_castle_bucket.png"],"1085":["Coconut","coconut.png"],"1086":["Beach Umbrella","beach_umbrella.png"],"1087":["Beach Towel","beach_towel.png"],"1088":["Buddy's Beach Ball","beachball2.png"],"1089":["Fire Ant Farm","antfarm.png?1"],"1090":["Safety Goggles","2129.png"],"1091":["Beatrix's Booming Brawl Box 01","bfw.png"],"1092":["Prune Juice","prunejuice.png"],"1093":["Green Torpedo","greenfw.png"],"1094":["Glass Jar","glassjar.png"],"1095":["Mayonnaise","mayo.png"],"1096":["Support's Ticket","sticket.png"],"1097":["Event Token","token.png"],"1098":["Belt of Freedom","freedombelt.png"],"1099":["Supply Bag 01","BagsAndBoxes_30_t.png"],"1100":["Supply Bag 02","BagsAndBoxes_30_t.png"],"1101":["Supply Crate 01","BagsAndBoxes_17_t.png"],"1102":["Supply Crate 02","BagsAndBoxes_17_t.png"],"1103":["Baba Cola","babacola.png"],"1104":["Baba's Snack Pack","babasnack.png"],"1105":["YoYo","yoyo.png"],"1106":["Mixed Nuts","nuts.png"],"1107":["Apple Turnover","appleturnover.png"],"1108":["Strange Temple Necklace","9419.png"],"1109":["Apple Crate 01","applecrate.png"],"1110":["Apple Slicer","applecutter.png"],"1111":["Steel Pickaxe","5296b.png"],"1112":["Jadeite","jadeite.png?1"],"1113":["Mossy Stone","viri_4012.png"],"1114":["Unpolished Pyrite","upyrite.png"],"1115":["Pyrite","pyrite.png"],"1116":["Bone 06","1276.PNG"],"1117":["Blood Crystal","2429.png"],"1118":["Nightshade Cap","6594.png"],"1119":["Rune Shard","3476.png"],"1120":["Broken Bangle","9090.png"],"1121":["Fangs","3980.png"],"1122":["Fenrir's Coin","4173.png"],"1123":["Pumpkin Juice","8874.png"],"1124":["Treat Bag 06","bag_t_03.png"],"1125":["Gummy Globber","candyfish.png"],"1126":["Thomas's Cup of PB","pbcup.png"],"1127":["Bird Key","birdkey.png"],"1128":["Rucksack","rucksack2.png"],"1129":["Sewing Needle","needle.png"],"1130":["Grand Piano","piano.png"],"1131":["Red Brick","redbrick2.png"],"1132":["Snow Shoes","snowshoes.png"],"1133":["Sail Cloth","2453.png"],"1134":["Gold Feed","goldfeed.png"],"1135":["Silk","silk.png"],"1136":["Fancy Clock","viri_4696.png"],"1137":["Pine Shelf","pineshelf.png"],"1138":["Book of Spells","afk_9510.png"],"1139":["Consumption Belt","afk_9592.png"],"1140":["Quicksilver's Ring","viri_3369b.png"],"1141":["Tombstone","afk_9605.png"],"1142":["Mana Scarab","afk_9531.png"],"1143":["Zombie Buddy Doll","zbuddy.png"],"1144":["Spooky Slime","afk_9541.png"],"1145":["Vampire Buddy Doll","vbuddy.png"],"1146":["Ghost Buddy Doll","gbuddy.png"],"1147":["Werewolf Buddy Doll","wbuddy.png"],"1148":["Friendship Bag 01","friendshipbag.png"],"1149":["Turkey Buddy Doll","tbuddy.png"],"1150":["Movember Buddy Doll","mbuddy.png"],"1151":["Jester Buddy Doll","jbuddy.png"],"1152":["Adventure Buddy Doll","ebuddy.png"],"1153":["Baba Bobblehead","bobble_baba.png"],"1154":["Cid Bobblehead","bobble_cid.png"],"1155":["Lobster","lobster.png"],"1156":["Shiny Present","shinypresent.png"],"1157":["Festive Eggnog","eggnog.png"],"1158":["Nut Cracker Buddy","nutcrackerbuddy.png"],"1159":["Nut Cracker Buddy Doll","cbuddy.png"],"1160":["Krampus Buddy Doll","kbuddy.png"],"1161":["Santa Buddy Doll","sbuddy.png"],"1162":["Rudolph Buddy Doll","rbuddy.png"],"1163":["Yule Goat","yulegoatsm.png"],"1164":["Holiday Garland","garland.png"],"1165":["Mariya's Festive Eggnog","recipe.png"],"1166":["Sappy Christmas Card","card_sappy.png"],"1167":["Gold Rudolph","goldrudolph.png"],"1168":["Gold Mittens","goldmittens.png"],"1169":["Gold Wreath","goldwreath.png"],"1170":["Maverick Chip","Maverick_coin.png"],"1171":["Frozen Radish","frozen_radish.png"],"1172":["Lucky Cat Buddy Doll","Manekinekobuddydoll.png"],"1173":["Snowman Buddy Doll","Snowman_Buddy_doll.png"],"1174":["Frozen Buddy Doll","Buddy_doll_frozen.png"],"1175":["Frozen Chest 02","frozen_chest.png"],"1176":["Fish Biscuit","fish_biscuit.png"],"1177":["Cooked Fish","6320.png"],"1178":["Strange Key 01","strangekey.png"],"1179":["Gary's Crushroom Key","mushroomkey.png"],"1180":["Gary's Diary Page 36","d_page36.png"],"1181":["Gary's Diary Page 77","d_page77.png"],"1182":["Fungus Processing and You","mushroombook.png"],"1183":["Painite","painite.png"],"1184":["Gainite","gainite.png"],"1185":["Gary's Diary Page 12","d_page12.png"],"1186":["Gary's Diary Page 86","d_page86.png"],"1187":["Heart-shaped Box 02","heartshapedbox1.png"],"1188":["Gare Bear","buffteddy2.png"],"1189":["Heart Candies","heartcandies.png"],"1190":["Cupid Buddy Doll","buddydoll_cupid.png"],"1191":["Groundhog Buddy Doll","buddydoll_groundhog.png"],"1193":["Two Hearts Belt","valbelt.png"],"1194":["Spring Basket 02","springbasket.png"],"1195":["Hummingbird Feeder","hummingbird_feeder.png"],"1196":["Honeysuckle","honeysuckle.png"],"1197":["Leprechaun Buddy Doll","leafymcluckybuddydoll.png"],"1198":["Tanooki Buddy Doll","tanooki_buddy_doll.png"],"1199":["Cockatrice Egg","cockatrice_egg.png"],"1200":["Raptor Chicken Egg","raptor_chicken_egg.png"],"1201":["Gold Laurel","goldleaflaurel.png"],"1202":["Magical Chest 02","magicchest01.png"],"1203":["Lemon Seltzer","lemonseltzer.png"],"1204":["Nirumdivar","stave1.png"],"1205":["Banana Peel","1586.png"],"1206":["frank's Bunny Mask","afk_8744.png"],"1207":["Purple Butterfly","afk_8578.png"],"1208":["Green Butterfly","afk_8578g.png"],"1209":["Blue Butterfly","afk_8578b.png"],"1210":["Red Butterfly","afk_8578r.png"],"1211":["Barbed Wire","barbedwire.png"],"1212":["Fuzzy Chick 01","fuzzychick1pink.png"],"1213":["Corn Bread","cornbread.png"],"1214":["Fuzzy Chick 02","Fuzzychick2.png"],"1215":["Fuzzy Chick 03","Fuzzychick3green.png"],"1216":["Fuzzy Chick 04","Fuzzychick3yellow.png"],"1217":["Fuzzy Chick 05","Fuzzychick1blue.png"],"1218":["Fuzzy Chick 06","Fuzzychick3.png"],"1219":["Fuzzy Chick 07","Fuzzychick2green.png"],"1220":["Fuzzy Chick 08","Fuzzychick1.png"],"1221":["Fuzzy Chick 09","Fuzzychick2pink.png"],"1222":["Fuzzy Chick 10","Fuzzychick1green.png"],"1223":["Fuzzy Chick 11","Fuzzychick2yellow.png"],"1224":["Fuzzy Chick 12","Fuzzychick3blue.png"],"1225":["Fuzzy Bunny","Fuzzybunny.png"],"1226":["Corn Buddy Doll","cornbuddydollx.png"],"1227":["Bunny Buddy Doll","bunnybuddydollx.png"],"1228":["Fuzzy Egg","fuzzychickegg.png"],"1229":["Cockatrice Ether Source","ethersource.png"],"1230":["Bait Bag 01","baitbag01.png"],"1231":["Ancient Treasure Belt","ancientbelt.png"],"1232":["Egg of Chicken","3270.png"],"1233":["Birthday Surprise Box 04","bsb01.png"],"1234":["4th Birthday Card","card_4th.png"],"1235":["Birthday Suit Buddy Doll","birthday_suit_undies_buddy_doll.png"],"1236":["Fantastic Buddy Doll","four_buddy_doll.png"],"1237":["Party Horn","party_horn.png"],"1238":["Pet Treat","pettreat.png"],"1239":["Shark Jaws","370.png"],"1240":["Sea Turtle","afk_8514.png?1"],"1241":["Sea Urchin","afk_8528.png"],"1242":["Ghost Jelly","afk_8592.png"],"1243":["Barnacle Shell","afk_8532.png"],"1244":["Buddy's Beach Bag","buddybag2.png"],"1245":["Sunscreen","sunscreen.png"],"1246":["Sun Shades","4221.png"],"1247":["Cicada","cicada.png?1"],"1248":["Cicada Shell","cicadashell.png"],"1249":["Mermaid's Scale","mermaidscale.png"],"1250":["Dino Buddy Doll","yoshi_buddy_doll.png"],"1251":["Vacation Buddy Doll","vacation_buddy_doll.png"],"1252":["Pineapple","1523.png"],"1253":["Mermaid's Necklace","5164.png"],"1254":["Fishing Hook","fishing_48_t.png"],"1255":["Ancient Stone Cicada","stonecicada.png?1"],"1256":["Mechanical Heart","mechheart.png"],"1257":["Medium Chest 03","8574.png"],"1258":["Stone Fragment","stonefragment.png"],"1259":["Blue Tang","bluetang.png?1"],"1260":["Magus Hat","5404.png"],"1261":["Beatrix's Booming Brawl Box 02","fireworks_box_2.png"],"1262":["Safety Mask","2755.png"],"1263":["The Big One","redrocket.png"],"1264":["Event Token Purse","BagsAndBoxes_46_t.png"],"1265":["Stone Key","stonekey2.png"],"1266":["Cheese Wheel","viri_4437.png"],"1267":["Hotdog Buddy Doll","hot_dog_buddy_doll.png"],"1268":["Uncle Sam Buddy Doll","unclesambuddydoll.png"],"1269":["Fish and Chips","fishnchips.png"],"1270":["Thomas's Tavern Tote","7307.png"],"1271":["School Buddy Doll","back_to_school_buddy_doll.png"],"1272":["Smart Buddy Doll","nerdy_buddy_doll.png"],"1273":["Inferno Pepper","infpepper.png"],"1274":["Dewstar's Journal","dewstarbook.png"],"1275":["Happy Farmiversary Card","card_farmiversary.png"],"1276":["Sugar Cane","scane.png"],"1278":["Ant Apple","ant_apple.png"],"1279":["Apple Ant","apple_ant.png"],"1280":["Apple Crate 02","applecrate.png"],"1281":["Apple Picker","applepicker.png"],"1282":["Apple Slice","apple_slice.png"],"1283":["Apple Buddy Doll","apple_buddy_doll.png"],"1284":["Fall Leaves","fallleaves.png"],"1285":["Bar of Silver","silverbar.png"],"1286":["Apple Ant Buddy Doll","ant_apple_buddy_doll.png"],"1287":["Apple Belt","applebelt.png"],"1288":["Bitten Apple","bittenapple.png"],"1289":["Green Rubee","greengem.png"],"1290":["Raw Meat","rawmeat.png"],"1291":["Mizzem's Daisies","MizzemsDaisies.png"],"1292":["Hensods's Bonsai","bonsai01.png"],"1293":["Tower Prep Pack 01","1570.png"],"1294":["Pink Jelly","pinkjelly.png"],"1295":["Dream Nail","dream_nail.png?3"],"1296":["Gold Seed Bag 01","gold_bag.png"],"1297":["Buddy Doll Bag 01","Buddybag3.png"],"1298":["Unrefined Sugar","unrefined_sugar.png"],"1299":["White Sugar","sugar-white.png"],"1300":["Brown Sugar","sugar-brown.png"],"1301":["Molasses","molasses.png"],"1303":["Sponge","sponge.png?3"],"1304":["Acorn Pie","acorn_pie.png"],"1305":["King Apple","king_apple3.png?1"],"1306":["George's Acorn Pie","recipe.png"],"1307":["Sugar Cane Seeds","scane_seeds.png"],"1308":["Certificate of Sugar Cane Giving","7896-yellow.png"],"1309":["Ghost Candy","ghost_candy.png"],"1310":["Pillow Case 01","pillow_case.png"],"1311":["Gold King Apple","king_apple_gold.png?1"],"1312":["Labubuddy Doll","labubuddy.png"],"1313":["Pumpkin Spiced Milk","Psm2.png"],"1314":["Bag of Ghost Candy","ghost_candy_bag.png"],"1315":["List of Corn Puns","cornlist.png"],"1316":["Corn Speedrun Trophy","corntrophy.png"],"1317":["Cursed Shield","9199.png"],"1318":["Buddy Doll Bag 02","Buddybag4.png"],"1319":["11th Leaf Centerpiece","centerpiece.png"],"1320":["Spooky Scarecrow","scarecrow.png"],"1321":["Travel Voucher","4876.png"],"1322":["Happy Halloween Card","halloween_card.png"],"1323":["Cornucopia 03","cornucopia.png"],"1324":["Gravy Boat","gravyboat.png"],"1325":["Parade Balloon Buddy Doll","paradefloatbuddydoll.png"],"1326":["Giving Box 01","nicebox1.png"],"1327":["Seashell Necklace","shell_necklace.png"],"1328":["Fancy Sword","fancysword.png"],"1329":["Leather Helmet","afk_9140.png"],"1330":["Reinforced Helmet","9096.png"],"1331":["Pearl Berry Jam","pbj.png"],"1332":["Ship Mast","viri_4089.png"],"1334":["Spiky Bracelet","5175.png"],"1335":["Re'taw Pail","8263w.PNG?1"],"1336":["Red Scarf","redscarf.png"],"1337":["Holiday Cheer Bundle 01","holidaycheerbundle.png"],"1338":["Holiday Cake","treecake.png"],"1339":["Box of Holiday Cakes","treecakebox.png"],"1340":["Gingerbread Buddy Doll","gingerbreadbuddydoll.png"],"1341":["Buddy Elf on a Shelf","belfonashelf.png"],"1342":["Ugly Buddy Sweater","ugly_sweater.png"],"1343":["Cotton Candy","cottoncandy.png"],"1344":["Mini Marshmallows","mms.png"],"1345":["Santa Bobblehead","bobble_santa.png"],"1346":["Gold Buddy Sweater","ugly_sweater_gold.png"],"1347":["Frozen Hops","frozen_hops.png"],"1348":["Ice Scraper","ice_scraper.png"],"1349":["Frozen Chest 03","frozenchest.png"],"1350":["Wampa Buddy Doll","wampabuddydoll.png"],"1351":["Duck Egg","duckegg2.png"],"1352":["Swamp Puzzle","puzzle3.png"],"1353":["Swamp Algae","swampalgae.png"],"1354":["Amber Mire Bloom","amberbloom.png"],"1355":["Sinkroot","3488.png"],"1356":["Bogslug","afk_8381.png"],"1357":["Swamp Thistle","finp_634.png"],"1358":["Mudcap","afk_8440.png"],"1359":["Glowshroom","glowshroom.png"],"1360":["Shadow Bloom","blackflower.png"],"1361":["Sporefly","1916.png"],"1362":["U'ral Talisman","viri_3731.png"],"1363":["Orange Dye","orangedye.png"],"1364":["Yellow Dye","yellowdye.png"],"1365":["Brown Dye","browndye.png"],"1366":["Black Dye","blackdye.png"],"1367":["Slimeback","slimeback.png"],"1368":["Glass Eye Urchin","afk_8843.png"],"1369":["Splatfish","splatterfish.png"],"1370":["Slobster","goobster.png"],"1371":["Slime Egg Shell","afk_8847.png"],"1372":["Boghead Snapper","afk_8800.png"],"1373":["Magenta Growth","afk_8827.png"],"1374":["Toxic Tendrils","finp_476.png"],"1375":["Reaver Claw","293.png"],"1376":["Bog Barnacle","382.png"],"1377":["Lavos Shard","408.png"],"1378":["Mini Slime Squid","3992.png"],"1379":["Bamboo","viri_4773.png"],"1380":["Gold Ring","goldring.png"],"1381":["Scrap Cloth","1529.png"],"1382":["Tin Can","198.png"],"1383":["Gold Slimeback","goldslimeback.png"],"1384":["Swamp Gourd","finp_382.png"],"1385":["Blubberfish","finp_415.png"],"1386":["Mist Lily","whiteflower.png"],"1387":["White Dye","whitedye.png"],"1388":["Orange Twine","orangetwine.png"],"1389":["White Twine","whitetwine.png"],"1390":["Black Twine","blacktwine.png"],"1391":["Yellow Twine","yellowtwine.png"],"1392":["Brown Twine","browntwine.png"],"1393":["Yellow Purse","yellowpurse.png"],"1394":["White Purse","whitepurse.png"],"1395":["Black Purse","blackpurse.png"],"1396":["Orange Butterfly","orangebutterfly.png"],"1397":["Yellow Butterfly","yellowbutterfly.png"],"1398":["Yellow Bag","yellowbag.png"],"1399":["Brown Bag","brownbag.png"],"1400":["Black Bag","blackbag.png"],"1401":["Black Cloak","blackcloak.png"],"1402":["White Cloak","whitecloak.png"],"1403":["Brown Cloak","browncloak.png"],"1404":["Black Shield","blackshield.png"],"1405":["Yellow Scarf","yellowscarf.png"],"1406":["Orange Scarf","orangescarf.png"],"1407":["Black Scarf","blackscarf.png"],"1408":["White Scarf","whitescarf.png"],"1409":["Cloth","690.png"],"1410":["Blue Shirt","blueshirt.png"],"1411":["Red Shirt","redshirt.png"],"1412":["Green Shirt","greenshirt.png"],"1413":["Orange Shirt","orangeshirt.png"],"1414":["Yellow Shirt","yellowshirt.png"],"1415":["Purple Shirt","purpleshirt.png"],"1416":["White Shirt","whiteshirt.png"],"1417":["Black Shirt","blackshirt.png"],"1418":["Tie Dye Scarf","tiedyescarf2.png"],"1419":["Propeller Hat","Propeller_hat.png"],"1420":["Basic Pillow","basicpillow.png"],"1421":["Bamboo Fence","bamboofence.png"],"1422":["Bamboo Trellis","bambootrellis.png"],"1423":["Bamboo Chair","bamboochair.png"],"1424":["Glowing Lantern","glowinglantern.png"],"1425":["Strong Paste","strongpaste.png"],"1426":["Gold Ruby Ring","goldrubyring.png"],"1427":["Gold Lemon Quartz Ring","goldlqring.png"],"1428":["Gold Aquamarine Ring","goldaqring.png"],"1429":["Gold Emerald Ring","goldemring.png"],"1430":["Gold Garnet Ring","goldgarnetring.png"],"1431":["Gold Diamond Ring","864.png"],"1432":["Tin Scraps","tinscraps.png"],"1433":["Bamboo Rope","rope_t_01.png"],"1434":["Gold Jade Ring","goldjadering2.png"],"1435":["Bamboo Flute","bambooflute.png"],"1436":["Egg of Duck","3270d.png"],"1437":["Veggie Juice","8879.png"],"1438":["Goostav Bobblehead","bobble_goostav.png"],"1439":["Fancy Pillow","Fancy_pillow.png"],"1440":["Oak Table","Oak_table_.png"],"1441":["Gazebo","Gazebo.png"],"1442":["Crown of Clover","Crownofclover.png"],"1443":["PHR Voucher","viri_3437.png"],"1444":["Heart-shaped Box 03","heartshapedbox1.png"],"1445":["Lovely Rose","afk_9604.png"],"1446":["Bear Buddy Doll","Bear_buddy.png"],"1447":["Podcast Swear Jar","Podcast_Swear_jar.png"],"1448":["Picnic Basket 01","picnicbasket.png"],"1449":["Piece 12","piece12.png?1"],"1450":["Piece 07","piece07.png?1"],"1451":["Piece 31","piece31.png?1"],"1452":["Sugar Cube","sugar_cube.png"],"1453":["Slime Buddy Doll","slimebuddydoll2.png"],"1454":["Slime Bucket","bucket_of_slime.png"],"1455":["Egg of Tree","egg_of_tree.png"],"1456":["Spring Basket 03","springbasket.png"],"1457":["Shamrock Milk","shamrock_milk.png"],"1458":["Leprechaun Hat","Leprechaun_hatnew.png"],"1459":["Toga Buddy Doll","toga_buddy_doll.png"],"1460":["Chapiku","Stripeymouse.png"],"1461":["Lucky Corn","lucky_corn.png"],"1462":["Lucky Potato","lucky_potato.png"],"1463":["Lucky Eggs","lucky_eggs.png"],"1464":["Lucky Bacon","lucky_bacon.png"],"1465":["Lucky Trout","lucky_trout.png"],"1466":["Harvest Bundle 01","harvest_bundle.png"],"1467":["Sun Egg","egg_sun.png"],"1468":["Moon Egg","egg_moon.png"],"1469":["Planet Egg","egg_planet.png"],"1470":["Black Hole Egg","egg_black_hold.png"],"1471":["Asteroid Egg","egg_asteroid.png"],"1472":["Comet Egg","egg_comet.png"],"1473":["Nebula Egg","egg_nebula.png"],"1474":["Garden Claw","garden_claw.png"],"1475":["Garden Trowel","trowel.png"],"1476":["Garden Crate 01","garden_crate.png"],"1477":["Egg Buddy Doll","Egg_buddy_doll.png"],"1478":["Astro Fuzzy Chick","astro_fuzzy_chick.png"],"1479":["Alien Fuzzy Chick","alien_fuzzy_chick.png"],"1480":["Fuzzy Trout","fuzzy_trout.png"],"1481":["Day Off Voucher","chorecoupon.png"],"1482":["Eggypalchi","Tama.png"],"1483":["Farmiversary Trophy 01","year1.png"],"1484":["Farmiversary Trophy 02","year2.png"],"1485":["Farmiversary Trophy 03","year3.png"],"1486":["Farmiversary Trophy 04","year4.png"],"1487":["Farmiversary Trophy 05","year5.png"],"1488":["Farmiversary Trophy 06","year6.png"],"1489":["Galactic Egg Basket","space_egg_chest.png"],"1490":["Birthday Surprise Box 05","bsb01.png"],"1491":["Fuzzy Trophy","fuzzytrophy.png"],"1492":["Gloorp","Gloorpp.png"],"1493":["Slimed Buddy Doll","Slimedbusdydoll.png"],"1494":["Blue Diamond Fish","bdfish.png"],"1495":["Monarch Butterfly","mbutterfly.png"],"1496":["Red Velvet Cake","Red_velvet.png"],"1497":["Thomas's Red Velvet Cake","recipe.png"],"1498":["5th Birthday Card","5th_card.png"],"1502":["Camping Buddy Doll","Campingbuddydoll.png"],"1503":["Fish Flakes","fish_flakes.png"],"1504":["Traveler's Bag 01","Patches.png"],"1505":["Coconut Water","1922.png"],"1506":["Valve","9330.png"],"1507":["Crowbar","crowbar.png"],"1508":["Cake","the_cake_is_a_lie.png"],"1509":["Buddy Box","Buddycube.png"],"1510":["Pine Shavings","wood_shavings.png"],"1511":["Wood Planer","planer.png"],"1512":["Goldfish Prize","Goldfishbag_item.png"],"1513":["Beatrix's Booming Brawl Box 03","Fireworksbox2026.png"],"1514":["Safety Headgear","safety_helmet.png"],"1515":["Hornworm","hornworm.png"],"1516":["Unicorn Shell","afk_8798.png"],"1517":["Twilight Squid","afk_8776.png"],"1518":["Gardening Buddy Doll","Gardeningbuddydoll.png"],"1519":["Rocket Trophy","Bottlerockettrophy.png"],"1520":["Roomba's Locket","Locket_real_chick.png"],"1521":["Robot Chicken","Robot_chicken.png"],"1522":["Temple Voucher","7901.png"],"1523":["Spring Cave Charm","Spring_cave_Charm.png"],"1524":["Highland Hollow Charm","Fairy_crystal_charm.png"],"1525":["Sol Grotto Charm","Stone_shell_charm.png"],"1526":["Ember Caverns Charm","Ancient_snail_charm.png"],"1527":["Fenrir's Den Charm","Jadeite_fenrir.png"],"1528":["Mossrock Mine Charm","Marimo_charm.png"],"1530":["Koala's Corgi","Koalascorgi.png"],"1531":["Lorn's Expedition Kit","Bag_with_strap.png"],"1532":["Glyph Sphere","glyphsphere.png"],"1533":["Blitz Buddy Doll","Tidusbuddydoll.png"],"1534":["Wooden Footstool","321.png"],"1535":["Veggie Juice Instruction Sheet","6978.png"],"1536":["Mariya's Wheelbarrow","viri_4734-b.png"],"1537":["Heavy Pickaxe","heavypickaxe.png"],"1538":["Croissant","4757.png"],"1540":["Gravicite","Mossy_jade.png"],"1541":["Unpolished Peridot","unperidot.png"],"1542":["Veinshard","Mossy_shard.png"],"1543":["Mossroom","Mossy_shroom.png"],"1544":["Green Gel","greengel.png"],"1545":["Mossy Cog","Mossy_gear_.png"],"1546":["Mossy Bone","Mossy_bone.png"],"1547":["Gravity Orb","Mossy_orb.png"],"1548":["Ancient Rune","Mossy_rune.png"],"1549":["Fossilized Viper","Mossy_fossil.png"],"1550":["Ruined Ether Hammer","Mossy_jackhammer.png"],"1551":["Ruined Ether Drill","Mossy_drill.png"],"1552":["Peridot","peridot.png"],"1553":["Condensed Gravicite","greenstone2.png"],"1554":["Mining Bag 01","miningbag01.png"],"1555":["Mining Bag 02","miningbag02.png"],"1556":["Mining Bag 03","miningbag03.png"],"1557":["Mining Bag 04","miningbag04.png"],"1558":["Mining Bag 05","miningbag05.png"],"1559":["CDSRS","154.png"],"1560":["Tree of Life Statue","treeoflife.png"],"1561":["Cid's Spare Pickaxe","cidpickaxe.png"],"1562":["Cave Paste","cavepaste.png"],"1563":["Aquacite Ring","aquacitering.png"],"1564":["Refined Esperium","esperiumore.png"],"1565":["Calmine Composite","calaminecomposite.png"],"1566":["Calmine Lotion","caliminelotion.png"],"1567":["Acid Extract","acid.png"],"1568":["Esperium Band","esperiumband.png"],"1569":["Green Halite Ring","greenhalitering.png"],"1570":["Mega Pine Seeds","seeds_mpine.png"],"1571":["Fairy Ring","fairyring.png"],"1572":["Refined Plum Ore","plumirondeposit.png"],"1573":["Ocean Stone","oceanstone.png"],"1574":["Deep Ocean Ring","deepoceanring.png"],"1575":["Plum Iron","plumiron.png"],"1576":["Ancient Bird Fossil","ancientbirdfossil.png"],"1577":["Ancient Ram Fossil","ancientramfossil.png"],"1578":["Pestle and Mortar","pestleandmortar.png"],"1579":["Chisel","chisel.png"],"1580":["Bright Lantern","brightlantern.png"],"1581":["Sunstone Ring","sunstonering.png"],"1582":["Quench","quench.png"],"1583":["Shining Earrings","shiningearrings.png"],"1584":["Strong Wire","strongwire.png"],"1585":["Stained Glass Art","stainedglassart.png"],"1586":["Flarite Ring","flaritering.png"],"1587":["Ornate Flarite Ring","ornateflaritering.png"],"1588":["Reforged Sword","reforgedsword.png"],"1589":["Embershard Staff","embershardstaff.png"],"1590":["Potion of Clarity","potionofclarity.png"],"1591":["Embershard Ring","embershardring.png"],"1592":["Cid's Minecart 01","cidsminecart.png"],"1593":["Cid Buddy Doll","Cid_buddy_doll.png"],"1594":["Detonator","viri_4128.png"],"1595":["Green Halite Earrings","greenhaliteearrings.png"],"1596":["Calmine Statue","calminestatue.png"],"1597":["Horn Powder","extractofhorn.png"],"1598":["Plum Goblet","plumgoblet.png"],"1599":["Joyful Ring","joyfulring.png"],"1600":["Ornate Anvil","ornateanvil.png"],"1601":["Redbrook Patch","redbrookpatch.png"],"1602":["Garnet Walking Stick","garnetwalkingstick.png"],"1603":["Pinecone Bird Feeder","pineconebirdfeeder.png"],"1604":["Tin Goblet","tingoblet.png"],"1605":["Ancient Pickaxe","ancient_pickaxe.png?2"],"1606":["Mining Bag 06","miningbag06.png"],"1607":["Sparkle Dust","Sparkle_dust.png"],"1608":["Mega Trout","megatrout.png"],"1609":["Gold Mega Trout","gmegatrout.png"],"1610":["Bag of Re'taw","Water_bag.png"],"1611":["Cid's Miner's Delight","recipe.png"],"1612":["Miner's Delight","632.png"],"1613":["Pie Machine","piemachine.png"],"1614":["Library Card","Library_card.png"],"1615":["Cookie Jar 01","cookie_jar.png"],"1616":["Takeout Bag 01","Takeout_bag.png"],"1617":["Takeout Bag 02","Takeout_bag.png"],"1619":["Egg of Oddvocado","Egg_of_oddvocado.png"],"1620":["Avocado","avocado.png"],"1621":["Cherries","4734.png"],"1622":["Raspberries","4740.png"],"1623":["Blueberries","4751.png"],"1624":["Pear","viri_4881.png"],"1625":["Oddvocado","4693.png"],"1626":["Purple Ghost Crab","spookycrab.png"],"1627":["Mega Lamprey Shark","762_ghe.png"],"1628":["Pillow Case 02","pillow_case.png"],"1629":["Wyvern Priestess Mask","883_ghe.png"],"1630":["Pumpkin Head Buddy Doll","phead_buddy_doll.png"],"1631":["Weird Doll","ducg_1234.png"],"1632":["Coal Storage","viri_4030.png"],"1633":["Spooky Trophy","spooky_trophy.png"],"1634":["Trophy of the Cheeky Purring Inn","riddle_trophy.png"],"1635":["Broken Fetters","broken_fetters.png"],"1636":["Mashed Potato Buddy Doll","mashed_potato_buddy_doll.png"],"1637":["Cornucopia 04","cornucopia.png"],"1638":["Ocarina","Ocarina.png"],"1639":["Mashed Potatoes","mashed_potatoes.png"],"1640":["Glass Gem Corn","glassgemcorn.png"],"1641":["Glass Gem Popcorn","Gempopcornoutline2.png"],"1642":["Fae Bracer","Glowing_bracer.png"],"1643":["Knuckle Buster Gauntlet","1501.png"],"1644":["Strong Shield","8651.png"],"1645":["Burning Buckler","Fire_shield.png"],"1646":["Hot Hot Heater Shield","nj_106.png"],"1647":["Ether Barrier Shield","nj_104.png"],"1648":["Wild Waves Tower Shield","2602.png"],"1649":["L&L Commemorative Pin","lal_pin.png"],"1650":["Holiday Cheer Bundle 02","holidaycheerbundle.png"],"1651":["Voucher Bag 01","2305.png"],"1652":["White Elephant Bag","white_elephant.png"],"1653":["Warm Hat","winterhat.png"],"1654":["Warm Sweater","wintersweater.png"],"1655":["Warm Socks","socks.png"],"1656":["Letter to North Pole","letter.png"],"1657":["White Elephant Buddy Doll","White_elephant_buddy.png"],"1658":["Holly","28_sm.png"],"1659":["Candy Cane Pickaxe","Candycane_pickaxe.png"],"1660":["Santa's Coal Mine Charm","Coalminecharm.png"],"1661":["Frozen Slimeback","frozen_slimeback.png"],"1662":["Frozen Boghead Snapper","frozen_boghead_snapper.png"],"1663":["Frozen Lavos Shard","frozen_lavos_shard.png"],"1665":["Pack of Warm Socks","packofwarmsocks.png"],"1666":["Frozen Potato","frozen_potato.png"],"1667":["Super Pet Treat","super_pet_treat.png?2"],"1668":["Ice Skates","ice_skates.png?1"],"1669":["Frozen Chest 04","frozenchest.png"],"1670":["Theme Voucher","7093.png"],"1671":["Figure Skating Buddy Doll","figure_skating_buddy.png"]};
const NPCS = {"merchant.png":{"name":"Baba Gec","best":[],"loves":[67,781,707,587,845],"likes":[50,33,193,284],"hates":[283,40,18],"xp":{"671":10000000,"742":1000}},"a_011.png":{"name":"Beatrix","best":[],"loves":[104,105,106,452,185],"likes":[111,144,103,236,46,303],"hates":[286,191,283,18],"xp":{"671":10000000,"742":1000}},"borgen.png":{"name":"Borgen","best":[],"loves":[123,186,458,266,37],"likes":[78,159,189,161,85,302],"hates":[203,191,116,53,488,18],"xp":{"671":10000000,"742":1000}},"buddy.png":{"name":"Buddy","best":[],"loves":[739,298,258,246,53,488],"likes":[113,23,287,157,277,43,284,362],"hates":[39,17,191,62,86,11,412,18],"xp":{"671":10000000,"742":1000}},"bumble.png":{"name":"Bumble","best":[],"loves":[1343,948,949,457,935,411],"likes":[706,1171,415,85,1344,412,63],"hates":[356,103,286,1273,809,18],"xp":{"742":1000,"671":10000000}},"captainlogan.png":{"name":"Captain Logan","best":[],"loves":[],"likes":[],"hates":[],"xp":{"671":10000000,"742":1000}},"Captthomas.png":{"name":"Captain Thomas","best":[],"loves":[194,458,460,457,500,1370],"likes":[57,192],"hates":[31,362,18],"xp":{"671":10000000,"742":1000}},"a_027.png":{"name":"Cecil","best":[],"loves":[1428,382,283,110,135,116,282,427],"likes":[41,287,120,260,302,284],"hates":[42,85,43,18],"xp":{"671":10000000,"742":1000}},"npc_horse.png":{"name":"Charles Horsington III","best":[],"loves":[188,44,379,483,159,217,586,1452,488],"likes":[187,19,382,163],"hates":[57,113,186,56,191,62,86,284,362,40,18],"xp":{"671":10000000,"742":1000}},"cid.png":{"name":"Cid","best":[],"loves":[789,606,106,634,1090,362],"likes":[104,171,77,40],"hates":[186,18],"xp":{"671":10000000,"742":1000}},"robot_05.png":{"name":"FR4NK","best":[],"loves":[],"likes":[],"hates":[18],"xp":{"671":10000000,"742":1000}},"npc_bunny1.png":{"name":"frank","best":[],"loves":[67,19,159],"likes":[535,171,23,285,42,382],"hates":[26,286,43,27,63,18],"xp":{"671":10000000,"742":1000}},"bear_01.png":{"name":"Gary Bearson V","best":[1188],"loves":[379,457,427,802],"likes":[42,303,63],"hates":[104,23,109,31,15,18],"xp":{"1188":100000000,"671":10000000,"742":1000}},"npc_beast.png":{"name":"Geist","best":[796],"loves":[458,463,645,646],"likes":[57,56,134,24],"hates":[237,104,106,277,18],"xp":{"796":100000000,"671":10000000,"742":1000}},"a_034.png":{"name":"George","best":[989],"loves":[379,144,109,505,362],"likes":[108,111,78,46,634,84],"hates":[113,186,45,18],"xp":{"989":100000000,"671":10000000,"742":1000}},"ghorgen.png":{"name":"Ghorgen","best":[],"loves":[],"likes":[],"hates":[],"xp":{"671":10000000,"742":1000}},"slime.png":{"name":"Goostav","best":[],"loves":[1359,1383,1378,1371,1384],"likes":[492,479,1208,302,284,1361,1353],"hates":[305,304,387,888,18],"xp":{"742":1000,"671":10000000}},"a_028.png":{"name":"Holger","best":[],"loves":[457,114,505,48,738],"likes":[379,108,131,132,186,164,25,634,586,27,63],"hates":[41,85,488,18],"xp":{"671":10000000,"742":1000}},"a_024.png":{"name":"Jill","best":[962],"loves":[65,846,110,135,75,586,24],"likes":[186,120,85,116,601,15],"hates":[191,46,412,362,134,18],"xp":{"962":100000000,"671":10000000,"742":1000}},"buddyl.png":{"name":"Leafy McLucky","best":[],"loves":[188,512],"likes":[187,203,74],"hates":[44,18],"xp":{"742":1000,"671":10000000}},"a_088.png":{"name":"Lorn","best":[],"loves":[78,161,85,141,58],"likes":[187,379,23,74,185,130,27,73],"hates":[39,116,284,362,18],"xp":{"671":10000000,"742":1000}},"mariya.png":{"name":"Mariya","best":[],"loves":[643,118,634,635,647,644,645,646,15],"likes":[29,13,26,185,85,586,31],"hates":[104,106,362,18],"xp":{"671":10000000,"742":1000}},"mummy_t_01.png":{"name":"Mummy","best":[],"loves":[113,1313,362,616,372,488],"likes":[45,236,360,364,427],"hates":[483,186,103,17,412,18],"xp":{"671":10000000,"742":1000}},"ragvin.png":{"name":"Ragvin","best":[],"loves":[123,114],"likes":[61,258],"hates":[43,18],"xp":{"671":10000000,"742":1000}},"npc_figure2.png":{"name":"Ric Ryph","best":[975],"loves":[512,236,75,238],"likes":[108,104,23,144,103,74,116,76],"hates":[41,285,186,260,85,488,18],"xp":{"975":99999999,"671":10000000,"742":1000}},"robot_02.png":{"name":"ROOMBA","best":[962],"loves":[144,215,601],"likes":[78,236,600],"hates":[187,91,108,111,85,412,18],"xp":{"962":100000000,"671":10000000,"742":1000}},"a_098.png":{"name":"Rosalie","best":[],"loves":[535,483,316,159,203,537,536,96,488],"likes":[44,379,41,19,285,452,185,53],"hates":[132,103,286,45,191,283,130,116,362,18],"xp":{"671":10000000,"742":1000}},"lornsanta.png":{"name":"Santa","best":[],"loves":[447,444,445,441,440,446,442,443],"likes":[85,412],"hates":[103,362,18],"xp":{"671":10000000,"742":1000}},"npc_figure.png":{"name":"Star Meerif","best":[785],"loves":[171,172,837],"likes":[26,42],"hates":[113,186,191,130,62,80,86,18],"xp":{"785":100000000,"671":10000000,"742":1000}},"a_048.png":{"name":"Thomas","best":[],"loves":[481,194,173,458,457,463],"likes":[132,17,277,185,25,498,192],"hates":[26,203,50,18],"xp":{"671":10000000,"742":1000}},"a_047.png":{"name":"Vincent","best":[],"loves":[512,379,237,86,75,635,84,300],"likes":[91,44,186,46,164,118,238,37],"hates":[41,53,73,141,488,18],"xp":{"671":10000000,"742":1000}}};
const LIB_DROPS = {"41":[["mine","Spring Cave"]],"54":[["mine","Highland Hollow"]],"75":[["explore","Gary's Crushroom"]],"103":[["mine","Spring Cave"]],"123":[["mine","Spring Cave"]],"144":[["mine","Highland Hollow"]],"175":[["mine","Ember Caverns"]],"176":[["mine","Highland Hollow"]],"177":[["mine","Sol Grotto"]],"178":[["mine","Ember Caverns"]],"219":[["mine","Mossrock Mine"]],"244":[["mine","Sol Grotto"]],"263":[["mine","Sol Grotto"]],"289":[["farm","Pine Seeds"]],"304":[["mine","Ember Caverns"]],"338":[["mine","Sol Grotto"]],"347":[["mine","Ember Caverns"]],"355":[["farm","Pumpkin Seeds","Oct"]],"361":[["farm","Corn Seeds","Oct"]],"389":[["mine","Fenrir's Den"]],"396":[["mine","Ember Caverns"]],"440":[["farm","Corn Seeds","Dec"]],"523":[["explore","Highland Hills","Apr"],["explore","Whispering Creek","Apr"]],"525":[["fish","Forest Pond","Apr"]],"527":[["explore","Black Rock Canyon","Apr"]],"531":[["explore","Ember Lagoon","Apr"]],"611":[["mine","Highland Hollow"]],"706":[["farm","Pea Seeds","Jan-Feb"]],"707":[["farm","Cabbage Seeds","Jan-Feb"]],"708":[["farm","Pine Seeds","Jan-Feb"]],"782":[["explore","Small Spring","Nov"]],"803":[["farm","Watermelon Seeds","Jul-Aug"]],"854":[["mine","Fenrir's Den"]],"879":[["mine","Spring Cave"]],"904":[["mine","Sol Grotto"]],"918":[["mine","Ember Caverns"]],"921":[["mine","Highland Hollow"]],"922":[["mine","Sol Grotto"]],"927":[["mine","Fenrir's Den"]],"965":[["farm","Tomato Seeds","Jan-Feb"]],"966":[["farm","Corn Seeds","Jan-Feb"]],"1024":[["explore","Ember Lagoon","Apr"]],"1025":[["farm","Leek Seeds","Apr"]],"1027":[["mine","Ember Caverns"]],"1041":[["fish","Crystal River","May"]],"1111":[["mine","Ember Caverns"]],"1113":[["mine","Mossrock Mine"]],"1115":[["mine","Mossrock Mine"]],"1155":[["mine","Mossrock Mine"]],"1171":[["farm","Radish Seeds","Jan-Feb"]],"1183":[["explore","Gary's Crushroom"]],"1185":[["explore","Gary's Crushroom"]],"1186":[["explore","Gary's Crushroom"]],"1214":[["fish","Emerald Beach","Apr"]],"1216":[["farm","Carrot Seeds","Apr"]],"1217":[["fish","Small Island","Apr"]],"1218":[["explore","Jundland Desert","Apr"]],"1222":[["farm","Cabbage Seeds","Apr"]],"1223":[["explore","Black Rock Canyon","Apr"]],"1240":[["fish","Emerald Beach","Jun-Jul"]],"1247":[["explore","Forest","Jun-Jul"],["explore","Misty Forest","Jun-Jul"]],"1248":[["explore","Forest","Jun-Jul"],["explore","Misty Forest","Jun-Jul"]],"1273":[["farm","Pepper Seeds","Aug"]],"1278":[["explore","Highland Hills","Sep"]],"1279":[["explore","Highland Hills","Sep"]],"1294":[["fish","Vast Ocean","Sep"]],"1343":[["farm","Cotton Seeds","Dec"]],"1344":[["farm","Cotton Seeds","Dec"]],"1347":[["farm","Hops Seeds","Jan-Feb"]],"1461":[["farm","Corn Seeds","Mar"]],"1462":[["farm","Potato Seeds","Mar"]],"1463":[["explore","Misty Forest","Mar"]],"1464":[["explore","Mount Banon","Mar"]],"1465":[["fish","Lake Tempest","Mar"]],"1480":[["fish","Farm Pond","Apr"]],"1515":[["farm","Tomato Seeds","Jun-Aug"]],"1516":[["fish","Small Island","Jul"]],"1517":[["fish","Vast Ocean","Jul"]],"1537":[["mine","Fenrir's Den"]],"1554":[["mine","Highland Hollow"]],"1555":[["mine","Sol Grotto"]],"1556":[["mine","Ember Caverns"]],"1557":[["mine","Fenrir's Den"]],"1558":[["mine","Mossrock Mine"]],"1605":[["mine","Mossrock Mine"]],"1626":[["fish","Lake Minerva","Oct"]],"1627":[["fish","Pirate's Cove","Oct"]],"1640":[["farm","Corn Seeds","Nov"]],"1666":[["farm","Potato Seeds","Jan-Feb"]]};
const SEASONAL = {"355":"Oct","361":"Oct","408":"Dec","411":"Dec-Jan","412":"Dec-Jan","428":"Dec-Jan","440":"Dec","441":"Dec","486":"Feb","488":"Feb","506":"Mar","523":"Apr","525":"Apr","527":"Apr","531":"Apr","546":"May","565":"Jul","616":"Aug/Oct","623":"May/Aug","663":"Oct","664":"Apr","666":"Oct","687":"Dec","706":"Jan-Feb","707":"Jan-Feb","708":"Jan-Feb","756":"Apr","782":"Nov","803":"Jul-Aug","870":"Oct","942":"Dec-Jan","943":"Dec-Jan","944":"Dec-Jan","945":"Dec-Jan","946":"Dec-Jan","947":"Dec-Jan","948":"Dec-Jan","949":"Dec-Jan","950":"Dec-Jan","951":"Dec-Jan","952":"Dec-Jan","953":"Dec-Jan","954":"Dec-Jan","955":"Dec-Jan","956":"Dec-Jan","957":"Dec-Jan","958":"Dec-Jan","959":"Dec-Jan","960":"Dec-Jan","961":"Dec-Jan","965":"Jan-Feb","966":"Jan-Feb","1024":"Apr","1025":"Apr","1041":"May","1045":"May","1157":"Dec","1163":"Dec","1171":"Jan-Feb","1214":"Apr","1216":"Apr","1217":"Apr","1218":"Apr","1222":"Apr","1223":"Apr","1240":"Jun-Jul","1247":"Jun-Jul","1248":"Jun-Jul","1273":"Aug","1278":"Sep","1279":"Sep","1294":"Sep","1313":"Oct","1319":"Nov","1320":"Oct","1342":"Dec","1343":"Dec","1344":"Dec","1347":"Jan-Feb","1457":"Mar","1461":"Mar","1462":"Mar","1463":"Mar","1464":"Mar","1465":"Mar","1480":"Apr","1496":"May","1515":"Jun-Aug","1516":"Jul","1517":"Jul","1626":"Oct","1627":"Oct","1640":"Nov","1659":"Dec","1661":"Dec-Jan","1662":"Dec-Jan","1663":"Dec-Jan","1666":"Jan-Feb"};
const UNIVERSAL = {"671":[10000000,[]],"742":[1000,[]]};
const LEVEL_XP = [0,1250,3750,7250,11750,17750,25250,34250,45250,58250,71399,98983,115359,133634,154028,176787,202186,230531,262164,297466,336863,380830,429897,484655,545764,613961,690068,775003,869790,975572,1093624,1225370,1372398,1536481,1700564,1883680,2088037,2316099,2570616,2854656,3171644,3525402,3920195,4360783,4852479,5401211,6013595,6697015,7459711,8310879,9260782,10320873,11503934,12824230,14297680,15942050,17777166,19825155,22110710,24661389,27507946,30684703,34229963,38186473,42601938,47529596,53666776,60515868,68159454,76689695,86209443,96833481,108689907,121921678,136688334,153167922,171559142,192083743,214989197,240551683,269079417,300916368,336446405,376097926,420349023,469733247,524846040,586351916,654992473,731595334,817084126,914489617,1018962144,1137785484,1270392331,1418381572,1583537564,1767851651,2000000000];
const CONTAINERS = {"511":[10,0,0,[],0],"454":[100,0,0,[],0],"510":[25,0,0,[],0],"512":[5,0,0,[],0],"509":[50,0,0,[],0],"829":[25,0,5,[[44,200,200],[379,10,10],[805,2,2],[827,10,10],[830,1,1]],0],"1109":[25,0,7,[[44,200,200],[379,25,25],[805,3,3],[827,10,10],[830,1,1],[1107,3,3],[1110,1,1]],0],"1280":[25,0,11,[[44,200,200],[379,50,50],[739,1,1],[805,5,5],[827,10,10],[830,1,1],[1107,3,3],[1110,1,1],[1279,5,5],[1281,1,1],[1285,1,1]],0],"1104":[25,0,9,[[67,30,30],[186,3,3],[716,1,1],[781,1,1],[810,2,2],[884,3,3],[1103,3,3],[1105,1,1],[1106,1,1]],0],"610":[25,0,12,[[44,25,25],[75,100,100],[95,50,50],[117,50,50],[145,10,10],[392,10,10],[427,10,10],[508,10,10],[605,1,1],[606,1,1],[607,1,1],[608,1,1]],0],"1314":[0,0,2,[[370,1,1],[1309,100,100]],0],"422":[0,0,5,[[150,1,1],[172,5,5],[228,1,1],[270,1,1],[338,5,5]],0],"698":[0,0,5,[[397,3,3],[398,3,3],[500,10,10],[508,10,10],[699,2,2]],0],"1610":[0,1,1,[[933,10,3000]],0],"940":[0,0,1,[[412,400,400]],0],"772":[0,0,1,[[729,25,25]],0],"1230":[0,1,5,[[18,10,250],[191,10,250],[192,10,250],[277,10,250],[498,10,250]],0],"790":[25,0,7,[[104,200,200],[105,200,200],[106,200,200],[452,100,100],[789,10,10],[791,25,25],[792,10,10]],0],"1091":[25,0,9,[[105,250,250],[106,250,250],[112,10,10],[452,150,150],[791,30,30],[792,15,15],[1090,2,2],[1092,4,4],[1093,5,5]],0],"1261":[25,0,11,[[452,150,150],[548,5,5],[584,5,5],[789,5,5],[791,40,40],[792,20,20],[1092,5,5],[1093,10,10],[1262,1,1],[1263,2,2],[1264,3,3]],0],"1513":[25,0,13,[[452,150,150],[548,5,5],[584,5,5],[789,5,5],[791,50,50],[792,30,30],[1081,1,1],[1092,2,2],[1093,20,20],[1263,3,3],[1264,3,3],[1514,1,1],[1515,7,7]],0],"547":[0,0,8,[[44,200,200],[61,200,200],[62,200,200],[117,200,200],[120,200,200],[194,100,100],[379,25,25],[508,10,10]],0],"1039":[0,1,23,[[377,1,2],[483,1,2],[494,1,2],[519,1,2],[603,1,2],[610,1,2],[636,1,2],[656,1,2],[673,1,2],[705,1,2],[715,1,2],[766,1,2],[779,1,2],[790,1,2],[807,1,2],[829,1,2],[863,1,2],[880,1,2],[936,1,2],[963,1,2],[972,1,2],[1032,1,2],[1039,1,1]],0],"1233":[0,1,33,[[377,1,2],[483,1,2],[494,1,2],[519,1,2],[603,1,2],[610,1,2],[636,1,2],[656,1,2],[673,1,2],[705,1,2],[715,1,2],[766,1,2],[779,1,2],[790,1,2],[807,1,2],[829,1,2],[863,1,2],[880,1,2],[936,1,2],[963,1,2],[972,1,2],[1032,1,2],[1082,1,2],[1091,1,2],[1104,1,2],[1109,1,2],[1124,1,2],[1156,1,2],[1175,1,2],[1187,1,2],[1194,1,2],[1202,1,2],[1233,1,1]],0],"1490":[0,1,43,[[377,1,2],[483,1,2],[494,1,2],[519,1,2],[603,1,2],[610,1,2],[636,1,2],[656,1,2],[673,1,2],[705,1,2],[715,1,2],[766,1,2],[779,1,2],[790,1,2],[807,1,2],[829,1,2],[863,1,2],[880,1,2],[936,1,2],[963,1,2],[972,1,2],[1032,1,2],[1082,1,2],[1091,1,2],[1104,1,2],[1109,1,2],[1124,1,2],[1156,1,2],[1175,1,2],[1187,1,2],[1194,1,2],[1202,1,2],[1244,1,2],[1261,1,2],[1270,1,2],[1280,1,2],[1323,1,2],[1337,1,2],[1349,1,2],[1444,1,2],[1456,1,2],[1476,1,2],[1490,1,1]],0],"861":[0,1,12,[[253,1,3],[323,10,100],[346,10,100],[347,10,400],[363,10,100],[508,10,600],[573,10,100],[657,1,1],[699,1,1],[716,1,1],[761,1,10],[762,1,1]],0],"483":[25,0,5,[[44,5,5],[112,1,1],[121,1,1],[316,1,1],[354,1,1]],0],"715":[25,0,7,[[44,50,50],[379,5,5],[488,5,5],[500,5,5],[536,5,5],[538,3,3],[716,1,1]],0],"1339":[0,0,2,[[1157,1,1],[1338,10,10]],0],"1297":[0,1,10,[[1143,1,1],[1145,1,1],[1146,1,1],[1147,1,1],[1149,1,1],[1150,1,1],[1159,1,1],[1160,1,1],[1161,1,1],[1162,1,1]],0],"1318":[0,1,7,[[1172,1,1],[1173,1,1],[1174,1,1],[1190,1,1],[1191,1,1],[1197,1,1],[1198,1,1]],0],"1244":[25,0,10,[[84,100,100],[379,25,25],[500,25,25],[1081,1,1],[1083,1,1],[1084,1,1],[1238,12,12],[1239,1,1],[1245,1,1],[1246,1,1]],0],"807":[25,0,6,[[44,50,50],[618,1,1],[619,1,1],[621,1,1],[809,2,2],[810,3,3]],0],"1043":[0,1,15,[[277,1,10],[282,1,10],[283,1,10],[284,1,10],[285,1,10],[286,1,10],[287,1,10],[362,1,10],[376,1,10],[382,1,10],[383,1,10],[384,1,10],[498,1,10],[599,1,10],[1042,1,10]],0],"399":[50,0,0,[],0],"429":[0,0,2,[[84,20,20],[86,20,20]],0],"430":[0,0,3,[[44,30,30],[194,30,30],[242,30,30]],0],"431":[0,0,4,[[46,40,40],[65,40,40],[170,40,40],[187,40,40]],0],"432":[0,0,5,[[84,50,50],[86,50,50],[123,50,50],[194,50,50],[426,50,50]],0],"433":[0,0,6,[[11,60,60],[13,60,60],[19,60,60],[27,60,60],[29,60,60],[31,60,60]],0],"434":[100,0,0,[],0],"435":[0,0,8,[[98,80,80],[99,80,80],[100,80,80],[101,80,80],[119,80,80],[133,80,80],[141,80,80],[173,80,80]],0],"436":[0,0,9,[[15,90,90],[53,90,90],[63,90,90],[75,90,90],[85,90,90],[123,90,90],[170,90,90],[326,90,90],[412,90,90]],0],"437":[0,0,10,[[41,100,100],[43,100,100],[44,100,100],[61,100,100],[62,100,100],[94,100,100],[110,100,100],[120,100,100],[282,100,100],[285,100,100]],0],"438":[0,0,4,[[112,11,11],[121,11,11],[137,11,11],[197,11,11]],0],"439":[150,0,0,[],0],"419":[0,0,4,[[44,3,3],[401,3,3],[426,3,3],[446,1,1]],0],"1592":[25,0,12,[[106,100,100],[368,200,200],[379,125,125],[789,25,25],[827,10,10],[830,1,1],[1107,3,3],[1285,1,1],[1554,5,5],[1555,5,5],[1556,5,5],[1594,1,1]],0],"1615":[0,1,3,[[657,1,1],[699,1,1],[716,1,1]],0],"602":[0,0,8,[[112,2,2],[123,100,100],[177,25,25],[186,5,5],[221,1,1],[305,25,25],[375,1,1],[475,10,10]],0],"377":[25,0,9,[[44,25,25],[61,10,10],[65,25,25],[69,1,1],[71,3,3],[91,50,50],[120,10,10],[281,3,3],[373,1,1]],0],"880":[25,0,9,[[44,100,100],[65,100,100],[69,75,75],[71,50,50],[281,25,25],[373,3,3],[745,5,5],[881,2,2],[883,1,1]],0],"1323":[25,0,9,[[65,100,100],[373,10,10],[500,50,50],[508,50,50],[881,2,2],[883,1,1],[1081,1,1],[1321,3,3],[1324,2,2]],0],"1637":[25,0,12,[[69,25,25],[112,3,3],[379,125,125],[883,1,1],[1092,1,1],[1324,3,3],[1437,25,25],[1522,1,1],[1615,1,1],[1616,10,10],[1617,10,10],[1639,2,2]],0],"548":[0,0,6,[[84,100,100],[86,50,50],[112,5,5],[185,10,10],[379,10,10],[508,5,5]],0],"753":[0,1,12,[[518,1,5],[521,1,5],[522,1,5],[523,1,5],[524,1,5],[525,1,5],[526,1,5],[527,1,5],[528,1,5],[529,1,5],[530,1,5],[531,1,5]],0],"1264":[0,0,1,[[1097,200,200]],0],"636":[25,0,8,[[44,50,50],[69,2,2],[71,5,5],[254,2,2],[281,5,5],[373,2,2],[634,2,2],[635,3,3]],0],"936":[25,0,8,[[84,100,100],[379,10,10],[500,10,10],[508,10,10],[674,3,3],[761,1,1],[934,2,2],[935,100,100]],0],"519":[25,0,6,[[20,12,12],[44,25,25],[53,3,3],[171,5,5],[518,1,1],[520,1,1]],0],"1148":[0,1,6,[[671,1,3],[785,1,3],[796,1,3],[962,1,3],[975,1,3],[989,1,3]],0],"963":[25,0,10,[[412,100,100],[500,5,5],[508,5,5],[706,50,50],[707,10,10],[708,5,5],[933,10,10],[964,2,2],[965,30,30],[966,3,3]],0],"1175":[25,0,10,[[84,25,25],[379,5,5],[412,100,100],[707,10,10],[739,1,1],[810,1,1],[965,30,30],[1170,5,5],[1171,50,50],[1176,1,1]],0],"1349":[25,0,11,[[84,125,125],[379,125,125],[412,100,100],[500,125,125],[508,125,125],[739,1,1],[887,1,1],[1176,1,1],[1238,12,12],[1347,50,50],[1348,2,2]],0],"1669":[25,0,11,[[84,150,150],[379,150,150],[412,100,100],[500,150,150],[508,150,150],[739,1,1],[887,1,1],[1176,1,1],[1666,50,50],[1667,2,2],[1668,2,2]],0],"1228":[0,1,12,[[1212,1,3],[1214,1,3],[1215,1,3],[1216,1,3],[1217,1,3],[1218,1,3],[1219,1,3],[1220,1,3],[1221,1,3],[1222,1,3],[1223,1,3],[1224,1,3]],0],"1489":[0,1,7,[[1467,1,3],[1468,1,3],[1469,1,3],[1470,1,3],[1471,1,3],[1472,1,3],[1473,1,3]],0],"1476":[25,0,10,[[753,10,10],[884,25,25],[1031,10,10],[1203,10,10],[1228,10,10],[1448,1,1],[1466,1,1],[1470,1,1],[1474,1,1],[1475,1,1]],0],"329":[0,0,6,[[44,25,25],[61,25,25],[62,25,25],[120,25,25],[123,50,50],[194,25,25]],0],"490":[0,0,6,[[44,100,100],[61,100,100],[62,100,100],[120,100,100],[123,100,100],[194,100,100]],0],"1326":[0,0,6,[[84,250,250],[112,25,25],[379,250,250],[500,250,250],[508,250,250],[1092,2,2]],0],"1296":[0,0,5,[[158,200,200],[160,100,100],[162,80,80],[190,50,50],[352,40,40]],0],"330":[0,1,7,[[41,10,50],[43,10,50],[48,10,50],[107,10,25],[113,10,50],[187,10,50],[189,10,50]],0],"334":[0,1,9,[[123,10,25],[164,10,25],[170,10,25],[199,1,10],[277,10,25],[282,10,25],[284,10,25],[286,10,25],[287,10,25]],0],"396":[0,1,8,[[157,10,50],[159,10,25],[161,10,25],[172,10,25],[189,10,25],[262,10,25],[281,10,25],[347,1,7]],0],"397":[0,1,10,[[147,1,2],[148,1,2],[149,1,2],[150,1,2],[151,1,2],[152,1,2],[153,1,2],[154,1,2],[155,1,2],[156,1,2]],0],"398":[0,1,10,[[221,1,2],[222,1,2],[223,1,2],[224,1,2],[225,1,2],[226,1,2],[227,1,2],[228,1,2],[229,1,2],[230,1,2]],0],"453":[0,1,8,[[84,10,20],[86,10,20],[112,1,10],[121,1,4],[123,10,150],[137,1,3],[194,10,20],[266,1,1]],0],"491":[0,1,12,[[457,1,5],[458,1,5],[459,1,5],[460,1,5],[461,1,5],[462,1,5],[463,1,5],[464,1,5],[465,1,5],[466,1,5],[580,1,5],[695,1,5]],0],"583":[0,1,4,[[331,1,5],[335,1,5],[347,1,3],[366,1,1]],0],"987":[0,0,7,[[187,100,100],[188,10,10],[501,1,1],[502,1,1],[503,1,1],[504,1,1],[988,2,2]],0],"1466":[0,0,8,[[112,100,100],[657,3,3],[661,10,10],[699,3,3],[716,3,3],[862,3,3],[1092,3,3],[1437,100,100]],0],"972":[25,0,7,[[44,50,50],[488,5,5],[607,1,1],[716,1,1],[884,10,10],[971,1,1],[973,2,2]],0],"1187":[25,0,7,[[44,100,100],[253,1,1],[488,5,5],[716,1,1],[971,1,1],[1188,1,1],[1189,3,3]],0],"1444":[25,0,11,[[253,1,1],[488,5,5],[500,125,125],[508,125,125],[716,3,3],[971,1,1],[1188,1,1],[1189,3,3],[1321,2,2],[1443,3,3],[1445,1,1]],0],"779":[25,0,7,[[587,3,3],[643,5,5],[644,5,5],[646,5,5],[647,5,5],[653,3,3],[778,5,5]],0],"1337":[25,0,12,[[425,1,1],[451,2,2],[699,5,5],[830,1,1],[884,10,10],[935,100,100],[1101,1,1],[1102,1,1],[1164,2,2],[1338,3,3],[1339,2,2],[1341,1,1]],0],"1650":[25,0,10,[[699,5,5],[830,1,1],[884,10,10],[1101,1,1],[1102,1,1],[1339,1,1],[1651,1,1],[1652,3,3],[1655,4,4],[1656,2,2]],0],"346":[0,0,6,[[94,50,50],[100,50,50],[123,100,100],[143,50,50],[248,50,50],[264,50,50]],347],"363":[0,0,6,[[145,5,5],[215,2,2],[236,1,1],[251,2,2],[339,8,8],[342,3,3]],347],"573":[0,0,5,[[65,10,10],[117,5,5],[250,1,1],[268,1,1],[305,10,10]],347],"1531":[25,0,11,[[172,250,250],[379,250,250],[505,100,100],[584,3,3],[599,20,20],[755,5,5],[810,1,1],[883,1,1],[1321,3,3],[1522,3,3],[1532,2,2]],0],"673":[25,0,7,[[84,100,100],[254,2,2],[379,10,10],[428,1,1],[500,10,10],[508,10,10],[674,3,3]],0],"1032":[25,0,7,[[176,10,10],[753,3,3],[756,1,1],[884,5,5],[1022,1,1],[1031,1,1],[1033,2,2]],0],"1202":[25,0,9,[[176,10,10],[753,5,5],[756,3,3],[884,5,5],[1031,3,3],[1203,2,2],[1204,1,1],[1206,1,1],[1224,3,3]],0],"1031":[0,1,10,[[1021,1,3],[1022,1,3],[1023,1,3],[1024,1,3],[1025,1,3],[1026,1,3],[1027,1,3],[1028,1,3],[1029,1,3],[1030,1,3]],0],"336":[0,0,3,[[44,100,100],[112,1,1],[123,50,50]],335],"337":[0,0,5,[[96,5,5],[125,5,5],[126,5,5],[146,5,5],[249,5,5]],335],"1257":[0,0,4,[[121,1,1],[163,25,25],[194,2,2],[583,1,1]],335],"1554":[0,1,2,[[820,1,10],[879,1,10]],0],"1555":[0,1,3,[[106,10,15],[879,10,15],[921,10,15]],0],"1556":[0,1,3,[[106,10,15],[921,10,15],[922,10,15]],0],"1557":[0,1,3,[[789,1,1],[922,10,20],[1111,10,20]],0],"1558":[0,1,3,[[789,1,5],[1111,10,25],[1537,10,25]],0],"1606":[0,1,3,[[789,1,5],[1537,10,25],[1605,10,25]],0],"482":[0,0,9,[[176,4,4],[195,10,10],[240,1,1],[249,10,10],[297,1,1],[335,3,3],[371,1,1],[459,3,3],[463,5,5]],366],"572":[0,0,5,[[266,1,1],[350,3,3],[373,2,2],[500,3,3],[538,3,3]],366],"1448":[0,0,10,[[84,250,250],[112,15,15],[500,100,100],[508,100,100],[635,7,7],[643,7,7],[644,3,3],[645,3,3],[661,7,7],[887,1,1]],0],"1310":[0,0,7,[[360,1,1],[364,1,1],[372,1,1],[656,1,1],[863,1,1],[1124,1,1],[1309,250,250]],0],"1628":[0,0,9,[[360,1,1],[364,1,1],[372,1,1],[656,1,1],[863,1,1],[1124,1,1],[1309,250,250],[1619,10,10],[1629,1,1]],0],"501":[50,0,0,[],0],"502":[25,0,0,[],0],"503":[10,0,0,[],0],"344":[0,0,3,[[123,20,20],[197,3,3],[242,1,1]],0],"534":[50,0,4,[[123,500,500],[379,50,50],[500,50,50],[508,50,50]],0],"974":[0,0,1,[[123,10,10]],0],"1082":[25,0,11,[[84,30,30],[90,1,1],[101,1,1],[112,3,3],[241,2,2],[379,3,3],[387,1,1],[604,1,1],[1081,1,1],[1083,2,2],[1084,2,2]],0],"1156":[25,0,8,[[84,100,100],[379,10,10],[500,10,10],[508,10,10],[674,3,3],[935,100,100],[1158,2,2],[1164,2,2]],0],"332":[0,0,6,[[41,10,10],[54,10,10],[80,10,10],[94,10,10],[143,10,10],[264,10,10]],331],"333":[0,0,5,[[36,10,10],[78,10,10],[110,10,10],[170,10,10],[193,10,10]],331],"494":[25,0,6,[[44,20,20],[46,15,15],[84,10,10],[187,10,10],[188,3,3],[349,2,2]],0],"1194":[25,0,9,[[44,50,50],[84,150,150],[187,100,100],[188,10,10],[379,15,15],[504,1,1],[729,200,200],[883,1,1],[1195,2,2]],0],"1456":[25,0,11,[[44,200,200],[84,200,200],[187,200,200],[188,50,50],[504,1,1],[772,10,10],[884,25,25],[1195,1,1],[1455,50,50],[1457,4,4],[1458,1,1]],0],"766":[25,0,5,[[605,1,1],[606,1,1],[607,1,1],[608,1,1],[762,1,1]],0],"603":[25,0,10,[[84,25,25],[86,10,10],[112,2,2],[452,2,2],[500,5,5],[508,5,5],[535,5,5],[536,5,5],[587,2,2],[604,3,3]],0],"1099":[0,0,3,[[508,30,30],[634,1,1],[644,1,1]],0],"1100":[0,0,3,[[500,30,30],[634,1,1],[645,1,1]],0],"1101":[0,0,4,[[508,100,100],[634,2,2],[644,2,2],[646,1,1]],0],"1102":[0,0,4,[[500,100,100],[634,2,2],[645,2,2],[646,1,1]],0],"584":[0,0,8,[[18,100,100],[185,3,3],[191,100,100],[192,100,100],[194,25,25],[277,100,100],[498,100,100],[500,5,5]],0],"1616":[0,1,6,[[634,1,1],[635,1,1],[641,1,5],[643,1,1],[644,1,1],[647,1,1]],0],"1617":[0,1,6,[[645,1,1],[646,1,1],[654,1,1],[661,1,1],[755,1,1],[781,1,1]],0],"1270":[25,0,9,[[379,25,25],[505,5,5],[755,5,5],[810,1,1],[882,3,3],[883,1,1],[1103,3,3],[1106,1,1],[1269,5,5]],0],"1293":[0,0,12,[[379,250,250],[500,250,250],[508,250,250],[653,6,6],[699,3,3],[752,1,1],[810,2,2],[830,1,1],[883,1,1],[1092,1,1],[1123,1,1],[1203,5,5]],0],"1504":[25,0,12,[[500,100,100],[508,100,100],[810,2,2],[883,1,1],[1092,3,3],[1123,2,2],[1238,12,12],[1239,1,1],[1321,2,2],[1443,3,3],[1503,10,10],[1505,1,1]],0],"360":[0,0,4,[[44,3,3],[242,1,1],[358,5,5],[359,5,5]],0],"364":[0,0,4,[[277,24,24],[358,5,5],[359,5,5],[362,1,1]],0],"372":[0,0,4,[[123,10,10],[335,1,1],[356,1,1],[370,3,3]],0],"656":[25,0,6,[[44,25,25],[355,1,1],[358,5,5],[359,5,5],[361,2,2],[657,2,2]],0],"863":[25,0,9,[[44,25,25],[355,3,3],[358,25,25],[359,25,25],[362,1,1],[370,25,25],[657,1,1],[862,1,1],[865,2,2]],0],"1124":[25,0,8,[[44,50,50],[355,3,3],[657,1,1],[663,1,1],[862,1,1],[1123,2,2],[1125,10,10],[1126,10,10]],0],"1651":[0,1,5,[[1081,1,1],[1321,1,5],[1443,1,5],[1481,10,15],[1522,1,3]],0],"888":[0,0,8,[[12,8,8],[18,8,8],[20,8,8],[22,8,8],[35,8,8],[38,8,8],[40,8,8],[277,8,8]],0],"1652":[0,1,108,[[11,1,10],[13,1,10],[17,1,10],[19,1,10],[23,1,10],[24,1,10],[25,1,10],[26,1,10],[27,1,10],[29,1,10],[31,1,10],[33,1,10],[35,1,10],[39,1,10],[40,1,10],[41,1,10],[42,1,10],[43,1,10],[45,1,10],[46,1,10],[52,1,10],[53,1,10],[56,1,10],[57,1,10],[58,1,10],[61,1,10],[62,1,10],[63,1,10],[73,1,10],[74,1,10],[75,1,10],[76,1,10],[77,1,10],[78,1,10],[79,1,10],[81,1,10],[82,1,10],[83,1,10],[85,1,10],[87,1,10],[88,1,10],[89,1,10],[90,1,10],[91,1,10],[92,1,10],[95,1,10],[97,1,10],[98,1,10],[99,1,10],[100,1,10],[101,1,10],[103,1,10],[104,1,10],[107,1,10],[108,1,10],[109,1,10],[110,1,10],[113,1,10],[116,1,10],[117,1,10],[118,1,10],[120,1,10],[128,1,10],[130,1,10],[131,1,10],[132,1,10],[141,1,10],[163,1,10],[164,1,10],[170,1,10],[171,1,10],[173,1,10],[187,1,10],[193,1,10],[202,1,10],[203,1,10],[236,1,10],[237,1,10],[282,1,10],[283,1,10],[284,1,10],[285,1,10],[286,1,10],[287,1,10],[302,1,10],[303,1,10],[314,1,10],[362,1,10],[382,1,10],[384,1,10],[427,1,10],[454,1,1],[481,1,10],[586,1,10],[738,1,10],[820,1,10],[821,1,10],[822,1,10],[824,1,10],[830,1,1],[842,1,10],[861,1,1],[883,1,1],[1123,1,1],[1335,1,10],[1382,1,10],[1653,1,1],[1654,1,1]],0],"705":[25,0,9,[[84,25,25],[86,25,25],[194,25,25],[379,5,5],[500,5,5],[508,5,5],[706,10,10],[707,4,4],[708,3,3]],0]};
const VALUABLE = [1092,1123,883,830,862,810,739,761,671,971,884,887,752];
const SEEDS = {"449":[450,1,12960],"257":[256,1,2880],"66":[67,1,480],"20":[19,1,2],"64":[65,1,240],"255":[254,1,5760],"30":[29,1,4],"14":[13,1,5],"160":[159,1,2],"190":[189,1,4],"352":[262,1,5],"162":[161,1,3],"158":[157,1,1],"47":[46,1,20],"51":[50,1,60],"588":[450,10,12960],"741":[254,10,5760],"1570":[409,10,480],"589":[373,10,8640],"395":[43,10,90],"34":[33,1,15],"28":[27,1,3],"12":[11,1,1],"410":[409,1,480],"49":[48,1,25],"68":[69,1,720],"32":[31,1,10],"631":[630,1,14400],"1307":[1276,1,90],"374":[373,1,8640],"16":[15,1,30],"60":[59,1,120],"70":[71,1,1440]};
const ALSO = {"1319":[],"187":[["found exploring","Misty Forest",41,41,42,42,0.3333],"Hummingbird pets (level 1)","Christmas Present 04 and more"],"1050":[],"1234":[],"1498":["Community Center"],"1567":["Workshop"],"787":["Workshop","Temple of Reward"],"1304":["Kitchen","Temple of Reward"],"91":[["found exploring","Misty Forest",19,19,20,20,0.3333],"Squirrel pets (level 1)","Cornucopia 01 and more"],"1152":[],"1479":[],"800":["Workshop"],"1354":[["found exploring","Sinking Swamp Exploring",45,45,42,42,0.4]],"244":["Lemur pets (level 6)",["place","mine","Sol Grotto"],["found exploring","Misty Forest",111070,111566,91855,89982,0.3333]],"126":["Workshop","Medium Chest 02"],"54":["Quarry (rarely)",["found exploring","Highland Hills",97,97,73,73,0.25],"Wishing Well"],"794":[],"1576":["Workshop"],"1605":["Workshop","Mining Bag 06",["place","mine","Mossrock Mine"]],"1577":["Workshop"],"1548":[["place","mine","Mossrock Mine"]],"1255":[],"1231":[],"1278":[["place","explore","Highland Hills","Sep"],["caught at","Apple Bobbing",1048,1048,1226,1226]],"1286":[],"1279":["Apple Crate 02",["place","explore","Highland Hills","Sep"]],"829":["Birthday Surprise Box 03 and more"],"1287":[],"1283":[],"805":["Apple Basket and more",["caught at","Apple Bobbing",1043,1043,1227,1227]],"1109":["Birthday Surprise Box 04 and more"],"1280":["Birthday Surprise Box 05"],"1281":["Apple Crate 02"],"830":["Apple Basket and more"],"1282":[["caught at","Apple Bobbing",4174,4174,4845,4845]],"1110":["Apple Crate 01 and more"],"1563":["Workshop"],"901":["Workshop"],"125":["Workshop","Medium Chest 02"],"41":["Quarry (rarely)",["found exploring","Small Spring",56,56,43,43,0.3333],"Wishing Well"],"508":["Workshop","Backpack and more","Temple of Reward"],"625":["The Tower"],"1471":["Galactic Egg Basket"],"1478":[],"1620":[],"844":["Workshop"],"237":["Workshop","Swine pets (level 3)","White Elephant Bag"],"1046":["Secret Passwords"],"1153":["Help Requests"],"780":["Help Requests"],"1104":["Birthday Surprise Box 04 and more"],"610":["Birthday Surprise Box 03 and more"],"381":["Help Requests","Secret Passwords"],"422":["Help Requests"],"698":["Help Requests"],"1610":[],"940":["Community Center"],"772":["Spring Basket 03"],"514":["The Tower"],"1230":["Help Requests","Townsfolk rewards","The Tower"],"1423":["Workshop"],"1421":["Workshop"],"1435":["Workshop"],"1433":["Workshop"],"1422":["Workshop"],"1379":[["found exploring","Sinking Swamp Exploring",11,11,12,12,0.4]],"1205":["Help Requests"],"714":["The Tower"],"1285":["Apple Crate 02 and more"],"1211":["Workshop"],"1243":["Shark pets (level 1)"],"1420":["Workshop"],"667":[["found exploring","Haunted House",587,587,503,502,0.375]],"793":[],"1087":[],"1086":[],"1446":[],"1048":["Temple of Reward"],"1061":["Help Requests"],"790":["Birthday Surprise Box 03 and more"],"1091":["Birthday Surprise Box 04 and more"],"1261":["Birthday Surprise Box 05"],"1513":[],"449":["Country Store"],"450":[["place","farm","Beet Seeds"],"Capybara pets (level 1)"],"677":["Workshop"],"848":[],"1098":[],"868":["House of Cards"],"851":["Help Requests"],"849":[],"1127":[],"902":[["place","mine","Spring Cave"]],"547":["Community Center"],"1235":[],"1039":["Birthday Surprise Box 03"],"1233":["Birthday Surprise Box 04"],"1490":["Birthday Surprise Box 05"],"1288":["Wolf pets (level 1)",["caught at","Apple Bobbing",1045,1045,1228,1228]],"1400":["Workshop"],"1401":["Workshop"],"1366":["Workshop"],"1470":["Galactic Egg Basket and more"],"104":["Workshop","Beatrix's Big Box of Boom and more"],"1395":["Workshop"],"1407":["Workshop"],"1404":["Workshop"],"1417":["Workshop"],"1036":["Help Requests"],"1390":["Workshop"],"1533":[],"447":["Temple of Reward",["place","mine","Santa's Coal Mine"]],"1065":["Workshop"],"1117":[["place","mine","Fenrir's Den"]],"1385":[["caught at","Sinking Swamp",14,14,14,14]],"1209":["Workshop"],"89":[["caught at","Crystal River",15,15,12,12],"Cat pets (level 3)","White Elephant Bag"],"57":[["caught at","Small Island",7,7,7,7],"White Elephant Bag"],"1494":[],"896":["Workshop"],"535":["Workshop","Bird pets (level 3)","Summer Basket"],"171":[["found exploring","Misty Forest",19,19,20,20,0.3333],"Cat pets (level 3)","White Elephant Bag and more"],"732":["Spring Seeds (randomly)","Hummingbird pets (level 3)"],"314":[["found exploring","Whispering Creek",64,64,57,57,0.2667],"Seal pets (level 6)","White Elephant Bag"],"546":["Community Center"],"406":[["found exploring","Santa's Workshop",25,21,26,22,0.4286]],"895":["Workshop"],"540":["Workshop","Wishing Well","Seal pets (level 1)"],"133":[["caught at","Vast Ocean",27,27,22,22],["caught at","Small Island",30,30,23,23],"Christmas Present 08"],"90":[["caught at","Small Island",14,14,11,11],"Cat pets (level 3)","Rosalie's Beach Tote and more"],"1410":["Workshop"],"568":[],"791":["Beatrix's Big Box of Boom and more"],"1259":[],"200":[["caught at","Emerald Beach",26,26,23,23],"Penguin pets (level 3)"],"899":["Workshop"],"1623":[],"131":[["caught at","Forest Pond",13,13,9,9],"Cat pets (level 3)","White Elephant Bag"],"21":["Workshop","Sawmill (hourly)",["place","mine","Santa's Coal Mine"]],"1376":[["caught at","Sinking Swamp",8,8,9,9]],"1372":[["caught at","Sinking Swamp",13,13,14,14]],"1356":[["found exploring","Sinking Swamp Exploring",38,38,35,35,0.4]],"973":["Heart-shaped Box 01"],"789":["Beatrix's Big Box of Boom and more","Temple of Reward","House of Cards"],"905":[["place","mine","Highland Hollow"]],"908":[["place","mine","Highland Hollow"]],"915":[["place","mine","Sol Grotto"]],"925":[["place","mine","Ember Caverns"]],"1116":[["place","mine","Fenrir's Den"]],"641":["Kitchen","Critter pets (level 6)","Takeout Bag 01"],"87":[["caught at","Crystal River",3,3,3,3],"Baboon pets (level 3)","White Elephant Bag"],"854":[["place","mine","Spring Cave"],["place","mine","Fenrir's Den"]],"879":["Workshop","Mining Bag 01 and more",["place","mine","Spring Cave"]],"986":[],"183":["Help Requests"],"552":["Help Requests"],"182":["Help Requests"],"210":["Help Requests"],"181":["Help Requests"],"184":["Help Requests"],"180":["Help Requests"],"209":["Help Requests"],"1138":[],"208":["Help Requests"],"861":["Wishing Well","White Elephant Bag","Temple of Reward"],"1062":["Help Requests"],"761":["Borgen Bag 01 and more","Temple of Reward","House of Cards"],"985":[],"105":["Workshop","Beatrix's Big Box of Boom and more"],"742":["Workshop"],"487":["Community Center"],"483":["Birthday Surprise Box 03 and more"],"715":["Birthday Surprise Box 03 and more"],"929":[["place","mine","Ember Caverns"]],"882":["Thomas's Tavern Tote"],"661":["Kitchen","Harvest Bundle 01 and more"],"1580":["Workshop"],"822":[["place","mine","Spring Cave"],"White Elephant Bag"],"257":["Country Store"],"256":[["place","farm","Broccoli Seeds"],"Wishing Well","Capybara pets (level 1)"],"1120":[["place","mine","Fenrir's Den"]],"1635":[],"858":["Temple of Reward"],"593":[["found exploring","Jundland Desert",177,177,154,154,0.2667]],"932":[["place","mine","Ember Caverns"]],"709":["Help Requests"],"129":["Workshop"],"1399":["Workshop"],"1403":["Workshop"],"1365":["Workshop"],"1300":["Sugar Cane Mill"],"1392":["Workshop"],"23":["Workshop","Snake pets (level 3)","White Elephant Bag"],"1063":["Help Requests"],"1509":["Help Requests"],"751":[],"1297":["Temple of Reward"],"1318":["Help Requests"],"739":["Apple Crate 02 and more","Temple of Reward","House of Cards"],"1341":["Holiday Cheer Bundle 01"],"747":["Help Requests","Townsfolk rewards","The Tower"],"1244":["Birthday Surprise Box 05"],"1088":[],"853":[],"807":["Birthday Surprise Box 03 and more"],"1034":["Community Center"],"298":["Exchange Center (when offered)","Community Center"],"1043":["Temple of Reward"],"690":[["caught at","Glacier Lake",7,7,7,7]],"1227":[],"520":["frank's Basket"],"1645":["Workshop"],"659":["Workshop"],"660":["Workshop","Critter pets (level 6)"],"66":["Country Store"],"781":["Kitchen","Baba's Snack Pack and more","Temple of Reward"],"67":[["place","farm","Cabbage Seeds"],"Capybara pets (level 1)","Baba's Snack Pack"],"1508":["Help Requests"],"877":["Community Center"],"878":["Community Center"],"823":[["place","mine","Spring Cave"]],"1565":["Workshop"],"1566":["Workshop"],"1596":["Workshop"],"1502":[],"1659":["Workshop"],"401":[["place","mine","Santa's Coal Mine"],["found exploring","Santa's Workshop",53,44,55,46,0.4286],"Christmas Stocking"],"361":[["found exploring","Haunted House",77,77,82,82,0.375],"Wishing Well","Treat Bag 04"],"426":[["found exploring","Santa's Workshop",53,44,55,46,0.4286],"Christmas Present 05 and more"],"358":[["found exploring","Haunted House",5,5,5,5,0.375],"Wishing Well","Treat Bag 01 and more"],"978":["Workshop"],"615":["Workshop","Wishing Well","Fox pets (level 3)"],"871":["Community Center"],"144":[["found exploring","Mount Banon",48,39,33,27,0.3333],["found exploring","Santa's Workshop",81,67,55,46,0.4286],"Swine pets (level 1)"],"497":["Community Center"],"132":[["caught at","Farm Pond",10,10,10,10],"Cat pets (level 1)","White Elephant Bag"],"20":["Country Store","Welcome Card and more"],"19":[["place","farm","Carrot Seeds"],"Christmas Present 06 and more"],"294":["Wishing Well"],"291":["Wishing Well"],"1054":["Wishing Well"],"1055":["Wishing Well"],"1056":["Wishing Well"],"1057":["Wishing Well"],"1053":["Wishing Well"],"295":["Wishing Well"],"1058":["Wishing Well"],"288":["Wishing Well"],"1059":["Wishing Well"],"292":["Wishing Well"],"290":["Wishing Well"],"293":["Wishing Well"],"1060":["Wishing Well"],"296":["Wishing Well"],"643":["Kitchen","Holger's Lunch Box and more"],"797":["Redbrook Adventures"],"856":[["place","mine","Spring Cave"]],"1562":["Workshop","Miner pets (level 3)"],"1559":["Help Requests"],"1067":["Help Requests"],"651":["Townsfolk rewards"],"703":["Help Requests"],"1012":["Temple of Reward"],"1009":["Temple of Reward"],"1005":["Temple of Reward"],"993":["Temple of Reward"],"1004":["Temple of Reward"],"1010":["Temple of Reward"],"995":["Temple of Reward"],"996":["Temple of Reward"],"999":["Temple of Reward"],"1002":["Temple of Reward"],"998":["Temple of Reward"],"994":["Temple of Reward"],"992":["Temple of Reward"],"1006":["Temple of Reward"],"1000":["Temple of Reward"],"1007":["Temple of Reward"],"997":["Temple of Reward"],"1013":["Temple of Reward"],"1308":["Temple of Reward"],"1011":["Temple of Reward"],"1001":["Temple of Reward"],"1003":["Temple of Reward"],"1008":["Temple of Reward"],"1460":[],"1051":["Help Requests"],"655":["Townsfolk rewards"],"356":["Wishing Well","Treat Bag 03",["found exploring","Haunted House",588,587,504,503,0.375]],"1266":["Schoolhouse"],"1621":[],"1579":["Workshop"],"541":["Secret Passwords"],"674":["Fancy Present and more"],"399":["Help Requests"],"429":["Help Requests"],"430":["Help Requests"],"431":["Help Requests"],"432":["Help Requests"],"433":["Help Requests"],"434":["Help Requests"],"435":["Help Requests"],"436":["Help Requests"],"437":["Help Requests"],"438":["Help Requests"],"439":["Help Requests"],"419":["Help Requests","Secret Passwords"],"424":["Temple of Reward"],"408":["Workshop","Community Center"],"481":["Workshop","Wishing Well","White Elephant Bag"],"1248":[["place","explore","Forest","Jun-Jul"],["place","explore","Misty Forest","Jun-Jul"],"Exchange Center (when offered)"],"1247":[["place","explore","Forest","Jun-Jul"],["place","explore","Misty Forest","Jun-Jul"]],"1154":["Help Requests"],"1593":[],"1592":[],"1611":["Help Requests"],"1561":["Help Requests"],"400":["Miner pets (level 6)"],"892":[],"97":[["caught at","Emerald Beach",3,3,4,4],"White Elephant Bag"],"749":["Help Requests"],"873":["Secret Passwords"],"1409":["Workshop"],"99":[["caught at","Emerald Beach",17,17,14,14],"Bird pets (level 1)","Christmas Present 08 and more"],"605":["Backpack and more"],"1632":["Help Requests"],"103":["Quarry (rarely)",["place","mine","Santa's Coal Mine"],["found exploring","Black Rock Canyon",8,8,9,9,0.3333]],"1199":["Help Requests"],"1229":["Help Requests"],"1505":["Traveler's Bag 01"],"1085":["Temple of Reward"],"968":[],"122":["Workshop","Squirrel pets (level 3)"],"1472":["Galactic Egg Basket"],"444":["Temple of Reward",["place","mine","Santa's Coal Mine"]],"315":["Workshop"],"101":[["caught at","Emerald Beach",3,3,4,4],"Christmas Present 08 and more"],"726":["Kitchen"],"1553":["Workshop"],"1139":[],"681":["Workshop"],"1177":["Polar Bear pets (level 6)"],"391":["Community Center"],"1615":["Cornucopia 04"],"637":["Workshop","Critter pets (level 1)"],"1019":["Help Requests"],"1213":[],"1226":[],"846":["Workshop"],"567":[],"629":["Workshop","Critter pets (level 6)"],"602":["Temple of Reward"],"64":["Country Store"],"1316":["Redbrook Adventures"],"65":[["place","farm","Corn Seeds"],"Wishing Well","Baboon pets (level 1)"],"377":["Birthday Surprise Box 03 and more","Community Center"],"880":["Birthday Surprise Box 03 and more"],"1323":["Birthday Surprise Box 05"],"1637":[],"1343":[["place","farm","Cotton Seeds","Dec"],["place","mine","Santa's Coal Mine"]],"255":["Country Store"],"254":[["place","farm","Cotton Seeds"],"Fox pets (level 1)","Fall Basket and more"],"1064":["Help Requests"],"574":[["caught at","Pirate's Cove",5,5,5,5]],"39":[["caught at","Lake Tempest",5,5,5,5],"Bear pets (level 1)","White Elephant Bag"],"1042":["Bug Bag 01"],"1538":[],"585":["Workshop"],"1507":["Help Requests"],"689":[["caught at","Glacier Lake",5,5,5,5]],"1442":["Workshop"],"756":["Magical Chest 01 and more"],"921":["Workshop","Mining Bag 02 and more",["place","mine","Highland Hollow"]],"30":["Country Store"],"29":[["place","farm","Cucumber Seeds"],"Frog pets (level 1)","Christmas Present 06 and more"],"1190":["Buddy Doll Bag 02"],"445":["Temple of Reward"],"1015":["Redbrook Adventures"],"1017":["Help Requests"],"1016":["Help Requests"],"1014":["Redbrook Adventures"],"1018":["Help Requests"],"1317":[],"383":["Lemur pets (level 6)","Bug Bag 01","Temple of Reward"],"441":["Soap Shop (2000 soap)","Wishing Well","Temple of Reward"],"440":[["place","farm","Corn Seeds","Dec"],"Temple of Reward","Community Center"],"1481":["Voucher Bag 01","House of Cards"],"1574":["Workshop"],"806":[],"1594":["Cid's Minecart 01"],"1274":["Help Requests"],"175":["Quarry (rarely)","Fox pets (level 6)",["place","mine","Ember Caverns"]],"606":["Backpack and more"],"513":["The Tower"],"1250":[],"267":[["caught at","Vast Ocean",16795,16795,15411,15411]],"446":["Christmas Stocking","Temple of Reward"],"626":["The Tower"],"261":[["found exploring","Mount Banon",85568,70356,69654,60655,0.3333]],"384":["Lemur pets (level 6)","Bug Bag 01 and more"],"1295":[],"17":[["caught at","Small Pond",2,2,2,2],["caught at","Forest Pond",3,3,4,4],"Cat pets (level 1)"],"1351":["Duck Pond"],"890":["Duck Pond"],"521":["Egg Basket"],"522":["Wishing Well","Egg Basket"],"523":["Egg Basket",["place","explore","Highland Hills","Apr"],["place","explore","Whispering Creek","Apr"]],"524":["Egg Basket","Exchange Center (when offered)"],"525":["Wheel of Borgen (rarely)","Egg Basket",["place","fish","Forest Pond","Apr"]],"518":["Egg Basket and more"],"526":["Egg Basket"],"527":["Egg Basket",["place","explore","Black Rock Canyon","Apr"],"Community Center"],"528":["Egg Basket"],"529":["Egg Basket","Community Center"],"530":["Egg Basket","Community Center"],"531":["Egg Basket",["place","explore","Ember Lagoon","Apr"],"Community Center"],"753":["Garden Crate 01 and more","Community Center"],"1477":[],"1029":["Magical Egg Basket"],"1021":["Magical Egg Basket"],"1022":["Magical Chest 01 and more"],"1232":["Temple of Reward"],"1436":[],"1023":["Magical Egg Basket"],"1024":["Magical Egg Basket",["place","explore","Ember Lagoon","Apr"]],"1025":["Magical Egg Basket",["place","farm","Leek Seeds","Apr"]],"1026":["Magical Egg Basket","Community Center"],"1619":["Pillow Case 02"],"1027":["Magical Egg Basket",["place","mine","Ember Caverns"],"Community Center"],"1028":["Magical Egg Basket","Community Center"],"1455":["Spring Basket 03"],"1030":["Magical Egg Basket"],"1038":[],"14":["Country Store"],"13":[["place","farm","Eggplant Seeds"],"Spider pets (level 1)","Christmas Present 06 and more"],"1482":[],"371":["Wishing Well","Mystical Chest 01"],"1526":["Help Requests"],"1591":["Workshop"],"1589":["Workshop"],"923":[["place","mine","Ember Caverns"]],"178":[["found exploring","Ember Lagoon",29,29,23,23,0.3333],"Wishing Well","Spider pets (level 1)"],"146":["Workshop","Spider pets (level 3)","Medium Chest 02"],"143":["Workshop","Wishing Well","Large Chest 01 and more"],"680":["Workshop","Wishing Well"],"353":["Help Requests"],"685":["Workshop"],"1568":["Workshop"],"821":[["place","mine","Spring Cave"],"Miner pets (level 1)","White Elephant Bag"],"492":["Workshop","Temple of Reward","Community Center"],"1647":["Workshop"],"819":["Exchange Center (when offered)"],"1264":["Beatrix's Booming Brawl Box 02 and more"],"1097":["Event Token Purse","Temple of Reward","Exchange Center (when offered)"],"828":[],"106":["Workshop","Hedgehog pets (level 1)","Beatrix's Big Box of Boom and more"],"1642":["Workshop"],"903":[["place","mine","Highland Hollow"]],"1571":["Workshop"],"636":["Birthday Surprise Box 03 and more"],"1284":["Wolf pets (level 3)"],"736":["Workshop"],"1136":["Workshop"],"474":["Workshop","Wishing Well"],"393":["Workshop","Wishing Well","Community Center"],"737":["Workshop"],"1439":["Workshop"],"301":["Workshop","Wishing Well"],"936":["Birthday Surprise Box 03 and more"],"669":["Secret Passwords"],"1328":["Workshop"],"774":["Workshop"],"817":["Workshop"],"1121":["Secret Passwords"],"1236":[],"1483":[],"1484":[],"1485":[],"1486":[],"1487":[],"1488":[],"42":["Chicken Coop (daily)",["found exploring","Small Spring",12,12,12,12,0.3333],["found exploring","Highland Hills",21,21,22,22,0.25]],"275":["Feed Mill"],"1122":[["place","mine","Fenrir's Den"]],"1527":["Help Requests"],"52":[["found exploring","Misty Forest",19,19,20,20,0.3333],["found exploring","Highland Hills",21,21,22,22,0.25],"Squirrel pets (level 1)"],"1157":["Box of Holiday Cakes","Temple of Reward"],"1671":[],"1089":["Workshop"],"914":[["place","mine","Sol Grotto"]],"970":[],"452":["Beatrix's Big Box of Boom and more","Exchange Center (when offered)","Community Center"],"1176":["Frozen Chest 02 and more"],"45":[["caught at","Small Pond",31,31,25,25],["caught at","Forest Pond",44,44,37,37],"Dog pets (level 1)"],"1503":["Traveler's Bag 01"],"1254":[],"975":["Friendship Bag 01"],"343":["Help Requests"],"232":[["caught at","Lake Minerva",5,5,5,5],"Wishing Well"],"234":[["caught at","Lake Minerva",26,26,21,21]],"1586":["Workshop"],"927":["Workshop","Miner pets (level 6)",["place","mine","Fenrir's Den"]],"173":[["caught at","Farm Pond",52,52,43,43],["caught at","Lake Tempest",58,58,47,47],"Christmas Present 08 and more"],"276":["Flour Mill","Critter pets (level 3)"],"201":[["caught at","Vast Ocean",34,34,30,30],"Penguin pets (level 3)"],"885":["Workshop"],"341":["Workshop","Steelworks"],"967":[],"910":[["place","mine","Highland Hollow"]],"919":[["place","mine","Sol Grotto"]],"857":[["place","mine","Spring Cave"]],"931":[["place","mine","Ember Caverns"]],"1549":[["place","mine","Mossrock Mine"]],"1068":["Help Requests"],"519":["Birthday Surprise Box 03 and more"],"1206":["Magical Chest 02"],"1148":["Help Requests"],"544":["The Tower"],"717":["Workshop"],"697":["Seal pets (level 6)",["caught at","Glacier Lake",20803,20803,20153,20153]],"688":[["caught at","Glacier Lake",5,5,5,5]],"953":[["caught at","Glacier Lake",2,2,2,2]],"950":[["caught at","Small Island",2,2,2,2],["caught at","Pirate's Cove",2,2,2,2]],"1662":[["caught at","Sinking Swamp",2,2,2,2]],"951":[["caught at","Small Island",2,2,2,2],["caught at","Crystal River",3,3,3,3],"Polar Bear pets (level 1)"],"961":[["caught at","Vast Ocean",57,57,43,43]],"946":[["caught at","Crystal River",2,2,2,2],"Polar Bear pets (level 3)"],"964":["Frozen Chest 01"],"1174":["Buddy Doll Bag 02"],"707":["Frozen Chest 01 and more",["place","farm","Cabbage Seeds","Jan-Feb"],"Exchange Center (when offered)"],"948":[["caught at","Small Pond",2,2,2,2],["caught at","Forest Pond",2,2,2,2],"Polar Bear pets (level 1)"],"963":["Birthday Surprise Box 03 and more"],"1175":["Birthday Surprise Box 04 and more"],"1349":["Birthday Surprise Box 05"],"1669":[],"959":[["caught at","Lake Minerva",34,34,25,25]],"966":["Polar Bear pets (level 6)","Frozen Chest 01",["place","farm","Corn Seeds","Jan-Feb"]],"960":[["caught at","Large Island",47,47,36,36],"Polar Bear pets (level 6)"],"958":[["caught at","Glacier Lake",21,21,15,15]],"957":[["caught at","Crystal River",29,29,21,21]],"938":["Temple of Reward"],"1347":["Frozen Chest 03",["place","farm","Hops Seeds","Jan-Feb"]],"952":[["caught at","Glacier Lake",2,2,2,2]],"939":["Community Center"],"1663":[["caught at","Sinking Swamp",20,20,14,14]],"949":[["caught at","Pirate's Cove",2,2,2,2],["caught at","Emerald Beach",2,2,2,2]],"945":[["caught at","Large Island",3,3,3,3],["caught at","Vast Ocean",4,4,4,4]],"706":["Polar Bear pets (level 1)","Frozen Chest 01 and more",["place","farm","Pea Seeds","Jan-Feb"]],"704":["Secret Passwords"],"1666":["Frozen Chest 04",["place","farm","Potato Seeds","Jan-Feb"]],"1171":["Polar Bear pets (level 1)","Frozen Chest 02",["place","farm","Radish Seeds","Jan-Feb"]],"943":[["caught at","Vast Ocean",3,3,3,3],"Polar Bear pets (level 3)","Community Center"],"947":[["caught at","Emerald Beach",2,2,2,2]],"956":[["caught at","Small Island",23,23,17,17]],"1661":[["caught at","Sinking Swamp",2,2,2,2]],"944":[["caught at","Lake Minerva",1,1,1,1],["caught at","Farm Pond",2,2,2,2]],"942":[["caught at","Large Island",2,2,2,2],"Polar Bear pets (level 3)"],"954":[["caught at","Emerald Beach",28,28,20,20]],"965":["Polar Bear pets (level 3)","Frozen Chest 01 and more",["place","farm","Tomato Seeds","Jan-Feb"]],"955":[["caught at","Pirate's Cove",25,25,18,18]],"653":["Workshop","Holger's Lunch Box and more","Temple of Reward"],"833":[],"1182":["Help Requests"],"1225":[],"1212":["Fuzzy Egg","Community Center"],"1214":["Fuzzy Egg",["place","fish","Emerald Beach","Apr"]],"1215":["Fuzzy Egg"],"1216":["Fuzzy Egg",["place","farm","Carrot Seeds","Apr"]],"1217":["Fuzzy Egg",["place","fish","Small Island","Apr"]],"1218":["Fuzzy Egg",["place","explore","Jundland Desert","Apr"]],"1219":["Fuzzy Egg"],"1220":["Fuzzy Egg","Community Center"],"1221":["Fuzzy Egg","Exchange Center (when offered)"],"1222":["Fuzzy Egg",["place","farm","Cabbage Seeds","Apr"]],"1223":["Fuzzy Egg",["place","explore","Black Rock Canyon","Apr"]],"1224":["Fuzzy Egg and more"],"1228":["Garden Crate 01"],"1491":[],"1480":[["place","fish","Farm Pond","Apr"]],"1184":["Workshop"],"1489":["Secret Passwords"],"1474":["Garden Crate 01"],"1476":["Birthday Surprise Box 05"],"1475":["Garden Crate 01"],"1518":[],"1188":["Heart-shaped Box 02 and more"],"665":["Community Center"],"316":["Workshop","Box of Chocolate 01"],"1602":["Workshop"],"317":["Workshop"],"1069":["Help Requests"],"1179":["Help Requests"],"1185":[["place","explore","Gary's Crushroom"]],"1180":[["found exploring","Gary's Crushroom",35714286,22727273,20833333,13888889,0.4]],"1181":[["found exploring","Gary's Crushroom",16666667,17857143,17857143,27777778,0.4]],"1186":[["place","explore","Gary's Crushroom"]],"1441":["Workshop"],"1070":["Help Requests"],"1071":["Help Requests"],"1306":["Help Requests"],"639":["Townsfolk rewards"],"1146":["Buddy Doll Bag 01"],"1309":["Bag of Ghost Candy and more","Exchange Center (when offered)"],"1242":["Shark pets (level 6)"],"329":["Community Center"],"490":[],"1340":[],"423":["Help Requests"],"117":["Workshop",["caught at","Crystal River",79,79,66,66],"Wishing Well"],"1368":[["caught at","Sinking Swamp",20,20,21,21]],"664":["Community Center"],"1640":[["place","farm","Corn Seeds","Nov"]],"1641":[],"1094":["Workshop"],"78":["Workshop",["found exploring","Ember Lagoon",21,21,15,15,0.3333],"Snake pets (level 1)"],"691":[["caught at","Glacier Lake",9,9,9,9]],"199":[["caught at","Crystal River",19,19,16,16],["caught at","Lake Tempest",28,28,23,23],"Cat pets (level 6)"],"1492":["Community Center"],"1424":["Workshop"],"1359":[["found exploring","Sinking Swamp Exploring",52,52,50,50,0.4]],"1532":["Lorn's Expedition Kit"],"835":[],"1428":["Workshop"],"1346":["Temple of Reward"],"160":["Gold Seed Bag 01"],"458":[["caught at","Crystal River",27,27,24,24],"Wishing Well","Grab Bag 07"],"459":[["caught at","Large Island",32,32,32,32],"Wishing Well","Grab Bag 07 and more"],"270":["Squirrel pets (level 6)","Bag of Presents 01"],"190":["Gold Seed Bag 01","Community Center"],"1431":["Workshop"],"460":[["caught at","Small Pond",22,22,19,19],"Wishing Well","Grab Bag 07"],"533":[],"352":["Gold Seed Bag 01"],"1429":["Workshop"],"1134":["Feed Mill"],"1430":["Workshop"],"507":["Community Center"],"1434":["Workshop"],"580":[["caught at","Pirate's Cove",37,37,37,37],"Grab Bag 07","Temple of Reward"],"1311":[],"1201":["Community Center"],"1427":["Workshop"],"1609":["Temple of Reward"],"1168":[],"162":["Gold Seed Bag 01"],"158":["Gold Seed Bag 01"],"658":["Temple of Reward",["place","farm","Potato Seeds"]],"1380":[["caught at","Sinking Swamp",57,57,54,54]],"1426":["Workshop"],"1167":["Temple of Reward"],"465":[["caught at","Small Island",57,57,48,48],"Wishing Well","Grab Bag 07"],"1296":["Help Requests","Townsfolk rewards"],"504":["Green Backpack and more"],"1383":[["caught at","Sinking Swamp",57,57,54,54]],"457":[["caught at","Farm Pond",36,36,32,32],"Wishing Well","Grab Bag 07"],"1169":[],"461":[["caught at","Lake Minerva",45,45,38,38],"Wishing Well","Grab Bag 07"],"1512":["Help Requests"],"271":["Wishing Well","Owl pets (level 6)","Community Center"],"463":[["caught at","Forest Pond",31,31,27,27],"Wishing Well","Grab Bag 07 and more"],"466":[["caught at","Vast Ocean",23,23,22,22],"Wishing Well","Grab Bag 07"],"748":["Townsfolk rewards"],"1438":["Help Requests"],"396":[["place","mine","Ember Caverns"],"Temple of Reward"],"397":["Bear pets (level 3)","Bag of Presents 02","Community Center"],"398":["Bear pets (level 6)","Bag of Presents 02","Community Center"],"453":["Community Center"],"583":["Medium Chest 03",["caught at","Glacier Lake",12708,12708,14415,14415]],"1130":["Workshop"],"382":["Lemur pets (level 6)","Bug Bag 01 and more","Community Center"],"1540":[["place","mine","Mossrock Mine"]],"1547":[["place","mine","Mossrock Mine"]],"1324":["Cornucopia 03 and more"],"834":[],"987":[],"575":[["caught at","Pirate's Cove",7,7,7,7]],"1208":["Workshop"],"56":[["caught at","Small Island",7,7,7,7],"Frog pets (level 3)","White Elephant Bag"],"350":["Workshop","Fox pets (level 1)","Mystical Chest 02"],"82":["Workshop","White Elephant Bag"],"1544":[["place","mine","Mossrock Mine"]],"1595":["Workshop"],"1569":["Workshop"],"824":[["place","mine","Spring Cave"],"Miner pets (level 3)","White Elephant Bag"],"138":[["caught at","Vast Ocean",16,16,14,14],"Wishing Well","Frog pets (level 3)"],"403":[["found exploring","Santa's Workshop",25,21,26,22,0.4286]],"74":["Workshop","White Elephant Bag"],"1289":["Wolf pets (level 6)"],"414":["Workshop"],"204":["Workshop","Hedgehog pets (level 6)"],"1412":["Workshop"],"506":["Community Center"],"1093":["Beatrix's Booming Brawl Box 01 and more"],"976":["Workshop"],"1191":["Buddy Doll Bag 02"],"532":["The Tower"],"609":["The Tower"],"191":["Trout Farm","Bait Bag 01 and more","Temple of Reward"],"1125":["Treat Bag 06"],"236":["Workshop",["place","mine","Santa's Coal Mine"],"Swine pets (level 3)"],"1066":["Workshop"],"699":["Bag of Presents 02 and more","Temple of Reward","House of Cards"],"1322":[],"832":[],"542":["The Tower"],"1189":["Heart-shaped Box 02 and more"],"671":["Workshop","Friendship Bag 01","Temple of Reward"],"484":[],"485":[],"486":["Community Center"],"972":["Birthday Surprise Box 03 and more"],"1187":["Birthday Surprise Box 04 and more"],"1444":["Birthday Surprise Box 05"],"971":["Heart-shaped Box 01 and more"],"607":["Backpack and more"],"1537":["Workshop","Mining Bag 05 and more",["place","mine","Fenrir's Den"]],"1292":[],"875":[],"755":["Kitchen","Lorn's Expedition Kit and more"],"109":[["found exploring","Forest",39,39,30,30,0.3333],"Owl pets (level 1)","White Elephant Bag"],"1524":["Help Requests"],"367":["Exchange Center (when offered)",["found exploring","Haunted House",39541,39771,33992,34114,0.375]],"1072":["Help Requests"],"779":["Birthday Surprise Box 03 and more"],"638":["Townsfolk rewards"],"1338":["Box of Holiday Cakes and more","Temple of Reward"],"451":["Holiday Cheer Bundle 01","Temple of Reward","Community Center"],"1337":["Birthday Surprise Box 05"],"1650":[],"1164":["Holiday Cheer Bundle 01 and more"],"687":["Workshop","Wishing Well"],"1658":[],"783":["House of Cards"],"1196":["Hummingbird pets (level 6)"],"47":["Country Store"],"46":[["place","farm","Hops Seeds"],"Frog pets (level 1)","Christmas Present 04 and more"],"165":["Workshop"],"1597":["Workshop"],"164":["Cow Pasture",["found exploring","Black Rock Canyon",52,52,44,44,0.3333],"Wishing Well"],"1515":["Beatrix's Booming Brawl Box 03",["place","farm","Tomato Seeds","Jun-Aug"]],"876":[],"217":["Workshop","Snake pets (level 1)"],"425":["Holiday Cheer Bundle 01"],"1646":["Workshop"],"565":[["place","farm","Potato Seeds"]],"1267":[],"388":["Workshop"],"1195":["Spring Basket 02 and more"],"1348":["Frozen Chest 03"],"696":[["caught at","Glacier Lake",14,14,14,14]],"1668":["Frozen Chest 04"],"1273":[["place","farm","Pepper Seeds","Aug"]],"721":["The Tower"],"169":["Workshop","Bear pets (level 6)"],"722":["The Tower"],"130":["Workshop","Armadillo pets (level 1)","White Elephant Bag"],"95":["Workshop",["place","mine","Santa's Coal Mine"],"Armadillo pets (level 1)"],"22":["Country Store","Ironworks","Iron Depot (automatically)"],"670":[],"355":["Wishing Well","Treat Bag 04 and more",["place","farm","Pumpkin Seeds","Oct"]],"265":["Workshop"],"264":["Workshop","Pet Rock pets (level 3)","Large Chest 01 and more"],"1112":[["place","mine","Fenrir's Den"]],"852":["The Tower"],"119":[["caught at","Vast Ocean",34,34,30,30],["caught at","Small Island",38,38,31,31],"Christmas Present 08"],"1151":[],"1052":["Help Requests"],"649":["Townsfolk rewards"],"762":["Borgen Bag 01 and more","Temple of Reward","House of Cards"],"1599":["Workshop"],"577":[["caught at","Pirate's Cove",10,10,10,10]],"812":[],"686":["Help Requests"],"682":["Workshop"],"1305":[["caught at","Apple Bobbing",3,3,4,4]],"728":[],"1033":["Magical Chest 01"],"1643":["Workshop"],"1530":[],"1160":["Buddy Doll Bag 01"],"1649":["Help Requests"],"1312":[],"260":["Workshop","Swine pets (level 3)"],"632":["Temple of Reward",["found exploring","Jundland Desert",232486,241779,212104,204471,0.2667]],"368":["Workshop","Red Dragon pets (level 3)","Cid's Minecart 01"],"904":[["place","mine","Highland Hollow"],["place","mine","Sol Grotto"]],"346":["Bear pets (level 6)","Borgen Bag 01","Community Center"],"363":["Bird pets (level 3)","Borgen Bag 01","Temple of Reward"],"573":["Borgen Bag 01",["caught at","Pirate's Cove",12057,12057,11853,11853]],"269":["Dog pets (level 6)","Community Center"],"500":["Workshop","Bird pets (level 6)","Bag of Presents 02 and more"],"25":[["caught at","Forest Pond",3,3,4,4],["caught at","Farm Pond",4,4,4,4],"White Elephant Bag"],"220":["Workshop","Blue Dragon pets (level 6)"],"1377":[["caught at","Sinking Swamp",57078,57078,57405,57405]],"166":["Workshop"],"841":["Workshop"],"118":["Workshop","White Elephant Bag"],"1329":["Workshop"],"239":["Workshop"],"110":["Workshop","Cow Pasture (daily)","Fox pets (level 1)"],"51":["Country Store"],"50":[["place","farm","Leek Seeds"],"Critter pets (level 1)"],"124":["Workshop"],"80":["Quarry (rarely)",["found exploring","Cane Pole Ridge",80,65,60,49,0.2857],"Wishing Well"],"62":["Orchard (daily)","Owl pets (level 1)","Birthday Present and more"],"1197":["Buddy Doll Bag 02"],"1458":["Spring Basket 03"],"1656":["Holiday Cheer Bundle 02"],"1614":["Help Requests"],"279":[["found exploring","Cane Pole Ridge",103275,86677,83772,69666,0.2857]],"837":["Workshop"],"1315":["Schoolhouse"],"1155":[["place","mine","Mossrock Mine"],"Temple of Reward"],"359":[["found exploring","Haunted House",13,13,14,14,0.375],"Wishing Well","Treat Bag 01 and more"],"79":["Workshop","White Elephant Bag"],"1044":["Help Requests"],"662":["Townsfolk rewards"],"1531":[],"716":["Baba's Snack Pack and more","Temple of Reward","House of Cards"],"673":["Birthday Surprise Box 03 and more"],"1445":["Heart-shaped Box 03"],"1464":[["place","explore","Mount Banon","Mar"]],"1172":["Buddy Doll Bag 02"],"1461":[["place","farm","Corn Seeds","Mar"]],"1463":[["place","explore","Misty Forest","Mar"]],"1462":[["place","farm","Potato Seeds","Mar"]],"468":["Help Requests"],"984":["Temple of Reward"],"1465":[["place","fish","Lake Tempest","Mar"]],"598":[["found exploring","Jundland Desert",57,57,49,49,0.2667]],"628":["Workshop","Wishing Well"],"198":[["caught at","Vast Ocean",6,6,7,7],["caught at","Small Island",7,7,7,7]],"718":["The Tower"],"1373":[["caught at","Sinking Swamp",11,11,10,10]],"211":[["caught at","Emerald Beach",22411,22411,19814,19814]],"773":[],"627":["The Tower"],"1032":["Birthday Surprise Box 03 and more"],"1202":["Birthday Surprise Box 04 and more"],"1031":["Garden Crate 01 and more","Community Center"],"176":["Workshop","Wishing Well","Magical Chest 01 and more"],"924":[["place","mine","Ember Caverns"]],"340":["Workshop","Wishing Well"],"216":["Workshop"],"1260":["Workshop"],"1142":[],"476":["Help Requests"],"1073":["Help Requests"],"758":[],"1165":["Help Requests"],"757":["Townsfolk rewards"],"1536":["Help Requests"],"814":["Schoolhouse","Redbrook Adventures"],"114":[["caught at","Vast Ocean",68,68,60,60],["caught at","Emerald Beach",89,89,77,77],"Penguin pets (level 1)"],"1636":[],"1639":["Cornucopia 04"],"1170":["Frozen Chest 02"],"1095":["Workshop"],"498":["Worm Habitat (hourly)","Bait Bag 01 and more","Community Center"],"1256":["The Tower"],"336":[["found exploring","Highland Hills",37144,37394,30623,31032,0.25]],"337":["Bear pets (level 3)",["found exploring","Black Rock Canyon",22173,22078,18704,18831,0.3333]],"1257":["Help Requests","The Tower"],"633":["Community Center"],"588":["Strange Onion pets (level 6)","Exchange Center (when offered)"],"741":["Temple of Reward","House of Cards","Exchange Center (when offered)"],"1627":[["place","fish","Pirate's Cove","Oct"]],"1570":["Temple of Reward","House of Cards","Exchange Center (when offered)"],"589":["Strange Onion pets (level 6)","House of Cards"],"1608":["Trout Farm"],"1253":["Schoolhouse"],"1249":[],"678":["Workshop","Wishing Well","Temple of Reward"],"418":[["found exploring","Santa's Workshop",142974,117253,112558,94967,0.4286]],"623":["Secret Passwords","Redbrook Adventures"],"85":["Cow Pasture (daily)","Christmas Present 09 and more"],"1612":["Kitchen"],"1344":[["place","farm","Cotton Seeds","Dec"],["place","mine","Santa's Coal Mine"]],"1378":[["caught at","Sinking Swamp",115,115,54,54]],"887":["Frozen Chest 03 and more","Temple of Reward"],"1554":["Miner pets (level 1)","Cid's Minecart 01",["place","mine","Highland Hollow"]],"1555":["Miner pets (level 1)","Cid's Minecart 01",["place","mine","Sol Grotto"]],"1556":["Miner pets (level 3)","Cid's Minecart 01",["place","mine","Ember Caverns"]],"1557":["Miner pets (level 6)",["place","mine","Fenrir's Den"]],"1558":[["place","mine","Mossrock Mine"]],"1606":[],"192":["Trout Farm","Bait Bag 01 and more"],"1386":[["found exploring","Sinking Swamp Exploring",86,86,80,80,0.4]],"417":["Help Requests","Secret Passwords"],"421":["Seal pets (level 3)"],"1106":["Baba's Snack Pack and more"],"1291":[],"219":[["place","mine","Mossrock Mine"],["found exploring","Small Cave",58521,45888,46083,35740,0.4]],"1301":["Sugar Cane Mill"],"1495":["Workshop"],"611":["Wishing Well",["place","mine","Highland Hollow"],["found exploring","Jundland Desert",780,778,679,680,0.2667]],"1468":["Galactic Egg Basket"],"792":["Beatrix's Big Box of Boom and more"],"1528":["Help Requests"],"1543":[["place","mine","Mossrock Mine"]],"1546":[["place","mine","Mossrock Mine"]],"1545":[["place","mine","Mossrock Mine"]],"1113":[["place","mine","Fenrir's Den"],["place","mine","Mossrock Mine"]],"1150":["Buddy Doll Bag 01"],"1358":[["found exploring","Sinking Swamp Exploring",32,32,27,27,0.4]],"576":[["caught at","Pirate's Cove",8,8,9,9]],"1074":["Help Requests"],"75":["Workshop","Wishing Well","Armadillo pets (level 3)"],"395":["Country Store"],"43":[["place","farm","Mushroom Spores"],["found exploring","Gary's Crushroom",3,3,3,3,0.4],["found exploring","Forest",18,18,19,19,0.3333]],"838":["Help Requests"],"136":[["caught at","Small Island",38,38,31,31],"Community Center"],"195":["Workshop","Spider pets (level 3)","Mystical Chest 01"],"482":["Community Center"],"572":[["caught at","Pirate's Cove",11899,11899,11872,11872]],"325":["Help Requests"],"842":["Workshop","White Elephant Bag"],"38":["Country Store","Ironworks","Iron Depot (automatically)"],"1473":["Galactic Egg Basket"],"654":["Kitchen","Takeout Bag 02"],"1118":[["place","mine","Fenrir's Den"]],"1204":["Magical Chest 02"],"840":["Schoolhouse"],"839":["Help Requests"],"618":["Buddy's School Bag"],"1159":["Buddy Doll Bag 01"],"1158":["Shiny Present"],"1440":["Workshop"],"303":["Sawmill",["found exploring","Whispering Creek",9,9,11,11,0.2667],"Hummingbird pets (level 6)"],"1638":["Schoolhouse"],"1573":["Workshop"],"907":[["place","mine","Highland Hollow"]],"1625":[],"515":["The Tower"],"493":["Help Requests"],"116":[["caught at","Crystal River",79,79,66,66],"White Elephant Bag"],"566":[],"34":["Country Store"],"635":["Kitchen","Fall Basket and more"],"33":[["place","farm","Onion Seeds"],"Critter pets (level 1)","White Elephant Bag"],"470":["Help Requests"],"1396":["Workshop"],"916":[["place","mine","Sol Grotto"]],"1363":["Workshop"],"734":["Spring Seeds (randomly)","Hummingbird pets (level 1)"],"402":[["found exploring","Santa's Workshop",25,21,26,22,0.4286]],"1406":["Workshop"],"1413":["Workshop"],"1388":["Workshop"],"61":["Orchard (daily)","Owl pets (level 1)","Birthday Present and more"],"579":[["caught at","Pirate's Cove",11,11,11,11]],"1600":["Workshop"],"1587":["Workshop"],"647":["Kitchen","Holger's Lunch Box and more"],"889":["Secret Passwords"],"893":[],"1665":["Help Requests"],"1183":[["place","explore","Gary's Crushroom"]],"713":["Workshop"],"775":["Workshop"],"385":["Help Requests"],"1325":[],"1049":[],"1237":[],"28":["Country Store"],"586":["Fox pets (level 3)","White Elephant Bag"],"735":["Help Requests"],"683":["Workshop","Temple of Reward"],"1624":[],"782":[["place","explore","Small Spring","Nov"]],"1331":[],"196":["Workshop"],"100":[["caught at","Emerald Beach",35,35,28,28],"Cat pets (level 6)","Christmas Present 08 and more"],"27":[["place","farm","Pea Seeds"],"Frog pets (level 1)","Christmas Present 06 and more"],"545":[],"624":[],"619":["Buddy's School Bag"],"12":["Country Store","Welcome Card"],"11":[["place","farm","Pepper Seeds"],"Christmas Present 06 and more"],"989":["Friendship Bag 01"],"1552":["Workshop"],"1578":["Workshop"],"1443":["Heart-shaped Box 03 and more"],"1045":["Community Center"],"550":["Community Center"],"820":["Workshop","Mining Bag 01 and more"],"1448":["Garden Crate 01","Temple of Reward"],"1613":["Help Requests"],"725":["Workshop","Critter pets (level 3)"],"495":["Community Center"],"979":["Schoolhouse"],"980":[],"764":[],"1450":["Exchange Center (when offered)"],"765":["Help Requests"],"770":["House of Cards"],"1449":["Temple of Reward"],"771":["Help Requests"],"784":[],"981":[],"763":[],"982":[],"769":["Help Requests"],"983":[["found exploring","Gary's Crushroom",12994,12933,13130,13143,0.4]],"1451":["Help Requests"],"1040":[],"253":["Borgen Bag 01 and more","Temple of Reward","House of Cards"],"1037":["Help Requests"],"1310":[],"1628":[],"826":["Sawmill",["place","mine","Santa's Coal Mine"]],"410":["Country Store"],"1510":["Workshop"],"1137":["Workshop"],"1252":[],"1603":["Workshop"],"1294":[["place","fish","Vast Ocean","Sep"]],"489":[],"571":[["caught at","Pirate's Cove",18932,18932,19279,19279]],"900":["Workshop"],"928":[["place","mine","Ember Caverns"]],"815":["Secret Passwords"],"1469":["Galactic Egg Basket"],"1598":["Workshop"],"1575":["Workshop"],"906":[["place","mine","Highland Hollow"],"Miner pets (level 1)"],"309":[["caught at","Large Island",8,8,8,8],"Bird pets (level 1)"],"1447":["Secret Passwords"],"712":["Workshop"],"375":["Wishing Well",["place","farm","Corn Seeds"],"Corn Prize Bag"],"501":["Green Backpack","Community Center"],"502":["Green Backpack"],"503":["Green Backpack","Community Center"],"754":["Workshop"],"49":["Country Store","Temple of Reward"],"48":[["place","farm","Potato Seeds"],"Strange Onion pets (level 1)","Grab Bag 01"],"1590":["Workshop"],"808":["Hummingbird pets (level 6)"],"684":["Workshop"],"442":["Temple of Reward"],"344":[],"534":["FarmRPG (1 year after joining)"],"596":[["found exploring","Jundland Desert",117,117,102,102,0.2667]],"179":[["found exploring","Ember Lagoon",60,60,49,49,0.3333],"Wishing Well","Owl pets (level 6)"],"796":["Friendship Bag 01"],"1419":["Workshop"],"115":[["caught at","Emerald Beach",44,44,38,38],"Frog pets (level 3)","Community Center"],"590":[["found exploring","Jundland Desert",298,298,260,260,0.2667]],"1630":[],"1123":["Tower Prep Pack 01 and more"],"672":[],"68":["Country Store"],"1313":["Schoolhouse"],"69":[["place","farm","Pumpkin Seeds"],"Wolf pets (level 1)","Cornucopia 01 and more"],"539":["Workshop","Wishing Well"],"570":[["caught at","Pirate's Cove",4,4,5,5],"Shark pets (level 3)"],"1207":["Workshop"],"83":["Workshop","White Elephant Bag"],"537":["Workshop"],"53":[["found exploring","Highland Hills",21,21,22,22,0.25],"Hummingbird pets (level 1)","Christmas Present 09 and more"],"1626":[["place","fish","Lake Minerva","Oct"]],"909":[["place","mine","Highland Hollow"]],"407":[["found exploring","Santa's Workshop",25,21,26,22,0.4286]],"73":["Workshop","White Elephant Bag"],"1415":["Workshop"],"977":["Workshop"],"912":[["place","mine","Sol Grotto"]],"1115":["Workshop",["place","mine","Mossrock Mine"]],"870":["Community Center"],"872":[],"644":["Kitchen","Holger's Lunch Box and more"],"1582":["Workshop"],"1140":[],"369":["Wishing Well","Exchange Center (when offered)","Community Center"],"32":["Country Store","Temple of Reward"],"31":[["place","farm","Radish Seeds"],"Christmas Present 06 and more","Community Center"],"827":["Apple Basket and more","Community Center"],"911":[["place","mine","Highland Hollow"]],"785":["Friendship Bag 01"],"1200":[],"323":["Borgen Bag 01","House of Cards",["found exploring","Whispering Creek",214408,204694,185736,179856,0.2667]],"394":["Community Center",["found exploring","Whispering Creek",134024,133499,122070,120890,0.2667]],"859":["Help Requests"],"1622":[],"1290":["Wolf pets (level 6)"],"1335":["Workshop","White Elephant Bag"],"933":["Bag of Re'taw and more",["found exploring","Sinking Swamp Exploring",17007,17164,18349,18424,0.4]],"1375":[["caught at","Sinking Swamp",13,13,13,13]],"319":[["found exploring","Whispering Creek",132,132,118,118,0.2667]],"723":["Kitchen"],"1131":["Workshop"],"1210":["Workshop"],"1041":[["place","fish","Crystal River","May"]],"898":["Workshop"],"536":["Workshop","Box of Chocolate 02 and more"],"974":[],"731":["Spring Seeds (randomly)","Hummingbird pets (level 6)"],"917":[["place","mine","Sol Grotto"]],"404":[["found exploring","Santa's Workshop",25,21,26,22,0.4286]],"897":["Workshop"],"1336":["Workshop"],"538":["Workshop","Wishing Well","Box of Chocolate 02 and more"],"1411":["Workshop"],"205":[["caught at","Emerald Beach",17,17,14,14],"Shark pets (level 1)"],"760":["Workshop"],"788":["Workshop"],"1496":["Temple of Reward"],"1601":["Workshop"],"233":[["caught at","Lake Minerva",13,13,10,10],"Baboon pets (level 6)"],"962":["Friendship Bag 01"],"1564":["Workshop"],"1572":["Workshop"],"1588":["Workshop"],"934":["Fancy Present",["place","mine","Santa's Coal Mine"]],"1330":["Workshop"],"1075":["Help Requests"],"631":["Country Store"],"630":[["place","farm","Rice Seeds"],"Seal pets (level 3)"],"365":["Help Requests"],"1521":["Help Requests"],"1519":[],"1076":["Help Requests"],"1520":["Help Requests"],"652":["Townsfolk rewards"],"193":["Workshop",["place","mine","Santa's Coal Mine"],"Dog pets (level 3)"],"1077":["Help Requests"],"1082":["Birthday Surprise Box 04 and more"],"642":[],"727":["Townsfolk rewards"],"724":["Townsfolk rewards"],"312":[["caught at","Large Island",12,12,12,12],"Shark pets (level 3)"],"96":["Workshop","Spider pets (level 3)","Medium Chest 02"],"376":["Lemur pets (level 3)","Bug Bag 01",["found exploring","Black Rock Canyon",818,817,703,702,0.3333]],"94":["Workshop","Wishing Well","Christmas Present 10 and more"],"1128":["Workshop"],"1162":["Buddy Doll Bag 01"],"448":[["found exploring","Santa's Workshop",68952,58450,56279,48389,0.4286]],"1551":[["place","mine","Mossrock Mine"]],"1550":[["place","mine","Mossrock Mine"]],"777":["Help Requests"],"1119":[["place","mine","Fenrir's Den"]],"668":["Redbrook Adventures"],"517":["The Tower"],"148":["Wishing Well","Blue Dragon pets (level 1)","Grab Bag 04"],"150":["Wishing Well","Blue Dragon pets (level 1)","Bag of Presents 01 and more"],"152":["Steelworks","Wishing Well","Blue Dragon pets (level 1)"],"154":["Steelworks","Wishing Well","Blue Dragon pets (level 3)"],"156":["Wishing Well","Green Dragon pets (level 6)","Grab Bag 04"],"221":["Green Dragon pets (level 6)","Corn Prize Bag and more",["place","farm","Corn Seeds"]],"222":["Fox pets (level 3)","Grab Bag 05",["caught at","Crystal River",2913,2913,2396,2396]],"223":["Red Dragon pets (level 1)","Grab Bag 05",["found exploring","Black Rock Canyon",8531,8497,7361,7412,0.3333]],"224":["Blue Dragon pets (level 3)","Grab Bag 05",["found exploring","Highland Hills",21174,21265,17198,17345,0.25]],"225":["Snake pets (level 6)","Grab Bag 05",["caught at","Lake Tempest",5267,5267,4304,4304]],"226":["Red Dragon pets (level 3)","Grab Bag 05","Community Center"],"227":["Fox pets (level 6)","Grab Bag 05",["found exploring","Ember Lagoon",7891,7960,6964,7008,0.3333]],"228":["Blue Dragon pets (level 6)","Bag of Presents 01 and more","Community Center"],"229":["Blue Dragon pets (level 6)","Grab Bag 05",["found exploring","Mount Banon",19450,15844,16396,13585,0.3333]],"230":["Spider pets (level 6)","Grab Bag 05","Temple of Reward"],"553":["Help Requests"],"930":[["place","mine","Ember Caverns"]],"582":["House of Cards"],"1090":["Beatrix's Booming Brawl Box 01"],"1514":["Beatrix's Booming Brawl Box 03"],"1262":["Beatrix's Booming Brawl Box 02"],"620":[],"1133":["Workshop"],"304":["Quarry",["found exploring","Black Rock Canyon",30,30,21,21,0.3333],["found exploring","Whispering Creek",37,37,27,27,0.2667]],"1084":["Buddy's Beach Bag and more"],"604":["Rosalie's Beach Tote and more"],"1083":["Buddy's Beach Bag and more"],"387":["Workshop",["found exploring","Jundland Desert",8,8,9,9,0.2667],"Rosalie's Beach Tote"],"202":["Quarry (10 minutes)",["found exploring","Black Rock Canyon",8,8,9,9,0.3333],"White Elephant Bag"],"1345":["Help Requests"],"1161":["Buddy Doll Bag 01"],"413":["Community Center"],"1660":["Help Requests"],"937":["Help Requests"],"1166":["Help Requests"],"1271":[],"617":["Help Requests"],"326":["Workshop","Christmas Present 09"],"1381":[["found exploring","Sinking Swamp Exploring",18,18,20,20,0.4]],"601":[["found exploring","Jundland Desert",21,21,23,23,0.2667]],"786":["The Tower"],"308":[["caught at","Large Island",7,7,7,7],"Penguin pets (level 6)"],"692":[["caught at","Glacier Lake",10,10,10,10]],"645":["Kitchen","Picnic Basket 01 and more","Temple of Reward"],"1240":[["place","fish","Emerald Beach","Jun-Jul"]],"1241":["Shark pets (level 3)"],"206":[["caught at","Emerald Beach",44,44,38,38],"Penguin pets (level 1)"],"274":["Wishing Well"],"1327":["Workshop"],"327":["Help Requests"],"693":[["caught at","Glacier Lake",12,12,12,12]],"311":[["caught at","Large Island",11,11,11,11],"Penguin pets (level 6)"],"719":["The Tower"],"1129":["Workshop"],"1360":[["found exploring","Sinking Swamp Exploring",93,93,87,87,0.4]],"1457":["Spring Basket 03"],"1239":["Buddy's Beach Bag and more"],"988":["Green Backpack"],"102":["Quarry (rarely)",["found exploring","Black Rock Canyon",85,85,68,68,0.3333],"Snake pets (level 3)"],"249":["Workshop","Spider pets (level 3)","Medium Chest 02 and more"],"77":["Workshop","Quarry (rarely)","Pet Rock pets (level 6)"],"248":["Workshop","Baboon pets (level 1)","Large Chest 01"],"1583":["Workshop"],"1156":["Birthday Surprise Box 04 and more"],"776":["Workshop"],"1332":["Workshop"],"795":[],"238":["Workshop","Swine pets (level 3)"],"646":["Kitchen","Holger's Lunch Box and more"],"141":[["caught at","Vast Ocean",9,9,7,7],"Shark pets (level 1)","Christmas Present 08 and more"],"1135":["Workshop","Community Center"],"1355":[["found exploring","Sinking Swamp Exploring",32,32,27,27,0.4]],"366":["Bird pets (level 6)","Grab Bag 08","Community Center"],"139":[["caught at","Vast Ocean",2,2,3,3],"Penguin pets (level 1)"],"266":["Snake pets (level 6)","Grab Bag 06 and more",["found exploring","Small Spring",72516,72869,61513,59988,0.3333]],"874":[],"1454":["Help Requests"],"1453":[],"1371":[["caught at","Sinking Swamp",15,15,17,17]],"1367":[["caught at","Sinking Swamp",6,6,6,6]],"1493":[],"302":[["found exploring","Whispering Creek",24,24,27,27,0.2667],"Red Dragon pets (level 1)","White Elephant Bag"],"813":[],"1370":[["caught at","Sinking Swamp",18,18,18,18],"Temple of Reward"],"595":["Workshop",["found exploring","Jundland Desert",201,201,194,194,0.2667]],"332":[["found exploring","Small Spring",7335,7304,6007,6016,0.3333]],"333":[["found exploring","Mount Banon",16915,13724,14375,12015,0.3333]],"342":["Wishing Well","Armadillo pets (level 6)","Large Chest 02"],"58":[["caught at","Small Island",3,3,3,3],"White Elephant Bag"],"1272":[],"428":["Workshop","Lovely Present"],"1132":["Workshop"],"941":[],"412":[["caught at","Forest Pond",4,4,4,4],["caught at","Small Pond",4,4,4,4],"Seal pets (level 1)"],"935":["Fancy Present and more"],"1173":["Buddy Doll Bag 02"],"411":["Workshop"],"614":["Help Requests","Townsfolk rewards","The Tower"],"1525":["Help Requests"],"920":[["place","mine","Sol Grotto"]],"551":["Secret Passwords"],"322":["Red Dragon pets (level 1)",["found exploring","Whispering Creek",132,132,118,118,0.2667]],"608":["Backpack and more"],"1607":["Workshop"],"578":[["caught at","Pirate's Cove",13,13,12,12]],"1334":["Workshop"],"310":[["caught at","Large Island",10,10,10,10]],"1369":[["caught at","Sinking Swamp",8,8,9,9]],"1303":[],"657":["Borgen Bag 01 and more","Temple of Reward","House of Cards"],"865":["Treat Bag 05"],"862":["Harvest Bundle 01 and more"],"1320":[],"1144":["Secret Passwords"],"1633":[],"675":["Workshop"],"1361":[["found exploring","Sinking Swamp Exploring",133,134,132,132,0.4]],"720":["The Tower"],"494":["Birthday Surprise Box 03 and more"],"1194":["Birthday Surprise Box 04 and more"],"1456":["Birthday Surprise Box 05"],"1523":["Help Requests"],"729":["Hummingbird pets (level 3)","Bag of Spring Seeds and more","Exchange Center (when offered)"],"766":["Birthday Surprise Box 03 and more"],"1585":["Workshop"],"1078":["Help Requests"],"472":["Help Requests"],"416":[["found exploring","Santa's Workshop",109,90,84,70,0.4286]],"98":[["caught at","Emerald Beach",8,8,9,9],"Shark pets (level 1)","Christmas Present 08 and more"],"197":["Raptor Pen (daily)","Christmas Present 11 and more"],"137":["Cow Pasture (daily)","Swine pets (level 6)","Christmas Present 11 and more"],"843":["Workshop"],"1111":["Workshop","Mining Bag 04 and more",["place","mine","Ember Caverns"]],"592":["Workshop"],"867":[],"759":["Workshop"],"392":["Workshop","Steelworks","Armadillo pets (level 6)"],"145":["Workshop","Steelworks","Armadillo pets (level 3)"],"743":["Workshop"],"134":[["caught at","Vast Ocean",34,34,30,30],["caught at","Emerald Beach",44,44,38,38]],"1258":[],"694":[["caught at","Glacier Lake",14,14,13,13]],"1265":[],"918":[["place","mine","Sol Grotto"],["place","mine","Ember Caverns"]],"40":[["found exploring","Ember Lagoon",4,4,5,5,0.3333],"Quarry (10 minutes)",["found exploring","Small Cave",9,6,9,6,0.4]],"516":["The Tower"],"345":["Community Center"],"1178":["Secret Passwords"],"496":["Community Center"],"235":[["caught at","Lake Minerva",13615,13615,10928,10928]],"1108":["Redbrook Adventures"],"128":["Hay Field (10 minutes)",["found exploring","Forest",18,18,19,19,0.3333],["found exploring","Misty Forest",41,41,42,42,0.3333]],"1047":[],"320":["Wolf pets (level 6)",["found exploring","Whispering Creek",132,132,118,118,0.2667]],"1425":["Workshop"],"1644":["Workshop"],"1584":["Workshop"],"456":["Workshop","Wishing Well"],"55":["Workshop"],"922":["Workshop","Mining Bag 03 and more",["place","mine","Sol Grotto"]],"768":["Help Requests"],"167":["Workshop","Baboon pets (level 1)"],"300":["Workshop"],"1307":["Country Store"],"1276":[["place","farm","Sugar Cane Seeds"]],"1452":["Workshop"],"603":["Birthday Surprise Box 03 and more"],"1467":["Galactic Egg Basket"],"1246":["Buddy's Beach Bag"],"88":[["caught at","Crystal River",3,3,3,3],"White Elephant Bag"],"825":["Workshop","Temple of Reward"],"374":["Country Store"],"373":[["place","farm","Sunflower Seeds"],"Bear pets (level 3)","Cornucopia 01 and more"],"1245":["Buddy's Beach Bag"],"1581":["Workshop"],"913":[["place","mine","Sol Grotto"]],"1667":["Frozen Chest 04"],"1099":["Help Requests","Redbrook Adventures"],"1100":["Help Requests"],"1101":["Holiday Cheer Bundle 01 and more"],"1102":["Holiday Cheer Bundle 01 and more"],"1081":["Beatrix's Booming Brawl Box 03 and more"],"1096":[],"1353":[["found exploring","Sinking Swamp Exploring",59,59,50,50,0.4]],"1384":[["found exploring","Sinking Swamp Exploring",66,66,57,57,0.4]],"1352":["Workshop"],"1357":[["found exploring","Sinking Swamp Exploring",18,18,20,20,0.4]],"92":[["found exploring","Misty Forest",41,41,42,42,0.3333],"Critter pets (level 3)","White Elephant Bag"],"306":[["caught at","Large Island",4,4,4,4],"Penguin pets (level 6)"],"549":[],"370":[["found exploring","Haunted House",21,21,14,14,0.375],"Wishing Well","Bag of Ghost Candy and more"],"1616":["Cornucopia 04"],"1617":["Cornucopia 04"],"1198":["Buddy Doll Bag 02"],"499":[["found exploring","Cane Pole Ridge",121,99,102,85,0.2857]],"420":[["place","mine","Santa's Coal Mine"]],"1522":["Cornucopia 04 and more"],"969":[],"881":["Cornucopia 02 and more"],"1263":["Beatrix's Booming Brawl Box 02 and more"],"1670":[],"1079":["Help Requests"],"648":["Townsfolk rewards"],"1126":["Treat Bag 06"],"1497":[],"1270":["Birthday Surprise Box 05"],"321":[["found exploring","Whispering Creek",132,132,118,118,0.2667]],"1418":["Workshop"],"752":["Tower Prep Pack 01","Temple of Reward"],"1382":[["caught at","Sinking Swamp",57,57,54,54],"White Elephant Bag"],"1604":["Workshop"],"1432":["Workshop"],"1459":[],"616":["Townsfolk rewards","Secret Passwords"],"16":["Country Store"],"15":[["place","farm","Tomato Seeds"],"Strange Onion pets (level 1)","Christmas Present 09"],"1141":[],"809":["Buddy's School Bag"],"231":[["caught at","Lake Minerva",2,2,2,2],"Hedgehog pets (level 6)"],"469":["Help Requests"],"1374":[["caught at","Sinking Swamp",28,28,28,28]],"597":[["found exploring","Jundland Desert",81,81,76,76,0.2667]],"1321":["Cornucopia 03 and more"],"1504":[],"252":["Workshop","Wishing Well"],"372":["Pillow Case 01 and more","Community Center",["found exploring","Haunted House",1967,1973,1689,1674,0.375]],"656":["Birthday Surprise Box 03 and more"],"863":["Birthday Surprise Box 03 and more"],"1124":["Birthday Surprise Box 04 and more"],"1560":["The Tower"],"313":["Help Requests"],"324":[["caught at","Large Island",9900,9900,10204,10204]],"386":["Help Requests"],"543":["The Tower"],"1634":[],"63":["Trout Farm",["caught at","Crystal River",7,7,7,7],["caught at","Farm Pond",10,10,10,10]],"1149":["Buddy Doll Bag 01"],"1517":[["place","fish","Vast Ocean","Jul"]],"163":["Workshop",["place","mine","Santa's Coal Mine"],"Hedgehog pets (level 3)"],"1193":[],"1362":[["found exploring","Sinking Swamp Exploring",250250,255363,241546,222025,0.4]],"1342":["Workshop","Temple of Reward"],"1268":[],"818":["Redbrook Adventures"],"1516":[["place","fish","Small Island","Jul"]],"855":[["place","mine","Spring Cave"]],"142":["Quarry (rarely)",["found exploring","Mount Banon",48,39,33,27,0.3333],"Pet Rock pets (level 1)"],"926":[["place","mine","Ember Caverns"]],"318":[["found exploring","Whispering Creek",51,51,42,42,0.2667],"Pet Rock pets (level 1)"],"1541":[["place","mine","Mossrock Mine"]],"1114":[["place","mine","Fenrir's Den"]],"93":["Quarry (rarely)",["found exploring","Misty Forest",86,86,65,65,0.3333],"Pet Rock pets (level 1)"],"76":["Workshop",["found exploring","Mount Banon",14,11,15,12,0.3333],["found exploring","Cane Pole Ridge",17,13,18,14,0.2857]],"1298":["Sugar Cane Mill"],"816":["The Tower"],"869":["Secret Passwords"],"1251":[],"488":["Box of Chocolate 02 and more"],"1506":["Workshop"],"1145":["Buddy Doll Bag 01"],"1535":["Help Requests"],"1437":["Workshop","Cornucopia 04 and more"],"1542":[["place","mine","Mossrock Mine"]],"850":["Townsfolk rewards"],"1080":["Help Requests"],"650":["Townsfolk rewards"],"767":[],"864":["Help Requests"],"443":["Wishing Well","Temple of Reward",["place","mine","Santa's Coal Mine"]],"884":["Baba's Snack Pack and more","Temple of Reward","House of Cards"],"1651":["Holiday Cheer Bundle 02"],"891":["Secret Passwords"],"328":["Workshop"],"1350":[],"1653":["White Elephant Bag","Temple of Reward"],"1655":["Holiday Cheer Bundle 02","Temple of Reward"],"1654":["White Elephant Bag"],"621":["Buddy's School Bag","Community Center"],"701":["Help Requests"],"60":["Country Store","Temple of Reward"],"59":[["place","farm","Watermelon Seeds"],"Strange Onion pets (level 3)"],"354":["Wishing Well","Box of Chocolate 01","Temple of Reward"],"801":[],"1631":["Secret Passwords"],"888":["Country Store"],"1147":["Buddy Doll Bag 01"],"70":["Country Store"],"71":[["place","farm","Wheat Seeds"],"Cornucopia 01 and more","Temple of Reward"],"622":["Community Center"],"1402":["Workshop"],"1387":["Workshop"],"1652":["Holiday Cheer Bundle 02"],"1657":[],"733":["Spring Seeds (randomly)","Hummingbird pets (level 3)"],"81":["Workshop","White Elephant Bag"],"1394":["Workshop"],"1408":["Workshop"],"1416":["Workshop"],"1299":["Sugar Cane Mill"],"1035":["Help Requests"],"1389":["Workshop"],"1648":["Workshop"],"121":["Workshop","Snake pets (level 6)","Box of Chocolate 01 and more"],"297":["Mystical Chest 01","Community Center",["place","farm","Tomato Seeds"]],"705":["Birthday Surprise Box 03 and more"],"477":[],"357":["Wishing Well",["found exploring","Haunted House",587,588,502,503,0.375]],"666":[],"663":["Treat Bag 06","Community Center"],"240":["Workshop","Wishing Well","Snake pets (level 3)"],"798":["Help Requests"],"1511":["Workshop"],"35":["Sawmill (hourly)",["found exploring","Forest",7,7,7,7,0.3333],["found exploring","Small Cave",9,6,9,6,0.4]],"72":["Workshop"],"455":["Workshop","Wishing Well"],"37":["Workshop"],"845":["Workshop",["place","mine","Santa's Coal Mine"]],"1534":["Workshop"],"272":["Wishing Well"],"36":["Workshop","Small Chest 02"],"127":["Workshop"],"894":["Workshop"],"299":["Workshop"],"738":["Workshop","White Elephant Bag"],"811":[],"18":["Country Store","Worm Habitat (hourly)","Bait Bag 01 and more"],"594":["Workshop","Wishing Well"],"1629":["Pillow Case 02"],"612":["Help Requests"],"613":["Workshop"],"427":["Workshop",["found exploring","Santa's Workshop",109,90,84,70,0.4286],"Backpack and more"],"1398":["Workshop"],"1397":["Workshop"],"1364":["Workshop"],"730":["Spring Seeds (randomly)","Hummingbird pets (level 1)"],"405":[["found exploring","Santa's Workshop",25,21,26,22,0.4286]],"24":[["caught at","Small Pond",2,2,2,2],["caught at","Forest Pond",3,3,4,4],"White Elephant Bag"],"1393":["Workshop"],"1405":["Workshop"],"1414":["Workshop"],"1391":["Workshop"],"803":[["place","farm","Watermelon Seeds","Jul-Aug"],"Community Center"],"1105":["Baba's Snack Pack"],"1163":["Workshop"],"702":["Help Requests"],"1143":["Buddy Doll Bag 01"]};
const KITCHEN = {"1304":[91,103,276,305,660,725,1300,1301],"641":[103,113,637],"661":[26,67,103,112,186,276,660],"781":[15,19,33,48,50,67,103,305,349,641],"643":[33,45,85,103,305,492,637,641],"726":[26,85,92,103,120,276,305,660,725],"755":[11,15,85,103,111,186,305,349,660],"1612":[19,33,43,48,103,137,305,637,856,909],"634":[11,19,33,43,50,103,637,641],"654":[11,15,19,27,29,33,103,637,641],"635":[33,103,637,641],"647":[50,65,103,137,305,349],"644":[19,48,65,85,103,242,305,319,349,629,637,641],"723":[26,85,92,103,276,305,319,660,725],"645":[33,62,85,103,250,492,574,637],"646":[27,58,103,141,284,305,630,637,641]};
const CONTAINER_TEXT = {"884":["Each void bag gives a single random item, chosen from a list of most of the items in the game.","Void Bag"]};
const CARD_SUITS = [["spadesQuantity","Spades"],["heartsQuantity","Hearts"],["diamondsQuantity","Diamonds"],["clubsQuantity","Clubs"],["jokerQuantity","Joker"]];
const FLEA = {"511":[3,[]],"454":[1,["White Elephant Bag"]],"510":[3,[]],"188":[1,["Hummingbird pets (level 3)","Wishing Well","Green Backpack and more"]],"512":[3,[]],"509":[3,[]],"123":[1,["Squirrel pets (level 3)","Wishing Well","Christmas Present 05 and more"]],"569":[1,["Bird pets (level 6)"]],"170":[0,["Raptor Pen (daily)",["found exploring","Forest",49,49,41,41,0.3333],"Dog pets (level 3)"]],"379":[0,["Workshop","Capybara pets (level 3)","Apple Basket and more"]],"1107":[1,["Apple Crate 01 and more"]],"44":[0,[["caught at","Apple Bobbing",1,1,1,1],"Orchard (daily)",["found exploring","Haunted House",45,45,40,40,0.375]]],"108":[0,[["found exploring","Forest",60,60,52,52,0.3333],"Squirrel pets (level 3)","Wishing Well"]],"1103":[1,["Baba's Snack Pack and more"]],"242":[1,["Wishing Well","Christmas Present 03 and more",["found exploring","Mount Banon",16815,13841,14194,11990,0.3333]]],"1314":[3,[]],"307":[0,[["caught at","Large Island",6,6,6,6],"Penguin pets (level 3)"]],"471":[1,["Wishing Well","Exchange Center (when offered)"]],"111":[1,[["found exploring","Forest",81,81,63,63,0.3333],"Owl pets (level 3)","Wishing Well"]],"113":[1,[["found exploring","Small Cave",67,52,56,43,0.4],"Dog pets (level 1)","Grab Bag 01 and more"]],"1339":[1,["Holiday Cheer Bundle 01 and more"]],"247":[1,["Wishing Well"]],"750":[3,[]],"285":[1,["Lemur pets (level 1)","Wishing Well","Bug Bag 01 and more"]],"107":[0,[["caught at","Farm Pond",42,42,32,32],"Grab Bag 01 and more"]],"186":[1,["Hedgehog pets (level 1)","Baba's Snack Pack and more"]],"215":[1,["Dog pets (level 6)","Wishing Well","Large Chest 02"]],"746":[3,[]],"591":[1,[["found exploring","Jundland Desert",298,298,259,260,0.2667]]],"475":[1,["Bird pets (level 6)","Wishing Well","Corn Prize Bag"]],"883":[1,["Cornucopia 02 and more"]],"581":[2,["Exchange Center (when offered)"]],"212":[1,["Squirrel pets (level 6)","Wishing Well",["found exploring","Small Spring",1097,1098,900,901,0.3333]]],"548":[1,["Beatrix's Booming Brawl Box 02 and more"]],"26":[0,["Chicken Coop (daily)","Owl pets (level 3)","White Elephant Bag"]],"245":[1,["Bird pets (level 1)","Wishing Well"]],"348":[1,["Wishing Well"]],"286":[1,["Lemur pets (level 1)","Wishing Well","Bug Bag 01 and more"]],"1269":[1,["Thomas's Tavern Tote"]],"194":[0,["Workshop","Bird pets (level 1)","Birthday Present and more"]],"259":[1,["Wishing Well"]],"479":[1,["Wishing Well",["found exploring","Forest",8292,8270,7000,7034,0.3333],["found exploring","Misty Forest",17862,17681,14534,14433,0.3333]]],"708":[1,["Polar Bear pets (level 6)","Frozen Chest 01 and more","Exchange Center (when offered)"]],"831":[3,[]],"287":[1,["Lemur pets (level 1)","Wishing Well","Bug Bag 01 and more"]],"140":[1,["Penguin pets (level 3)",["caught at","Vast Ocean",137,137,121,121]]],"415":[0,[["place","mine","Santa's Coal Mine"]]],"1326":[3,[]],"710":[1,["Seal pets (level 6)"]],"467":[2,[["caught at","Large Island",3280,3280,3320,3320]]],"159":[1,["Snake pets (level 6)","Wishing Well","Grab Bag 03"]],"189":[1,["Hedgehog pets (level 3)","Wishing Well","Grab Bag 01 and more"]],"262":[1,["Baboon pets (level 3)","Wishing Well","Grab Bag 03"]],"172":[1,["Cat pets (level 6)","Wishing Well","Bag of Presents 01 and more"]],"462":[1,[["caught at","Lake Tempest",99,99,83,83],"Wishing Well","Grab Bag 07"]],"281":[1,["Frog pets (level 6)","Wishing Well","Cornucopia 01 and more"]],"161":[1,["Capybara pets (level 1)","Wishing Well","Grab Bag 03"]],"157":[1,["Baboon pets (level 6)","Wishing Well","Grab Bag 03"]],"695":[0,[["caught at","Glacier Lake",40,40,40,40],"Seal pets (level 6)","Grab Bag 07"]],"464":[1,[["caught at","Emerald Beach",76,76,67,67],"Wishing Well","Grab Bag 07"]],"351":[1,["Wishing Well","Exchange Center (when offered)"]],"330":[1,[["caught at","Forest Pond",338,338,283,283]]],"334":[1,["Wishing Well",["found exploring","Small Cave",865,673,696,542,0.4]]],"491":[1,["Capybara pets (level 6)","Wishing Well","Exchange Center (when offered)"]],"112":[0,["Workshop","Baboon pets (level 6)","Beatrix's Booming Brawl Box 01 and more"]],"120":[0,["Vineyard (daily)","Owl pets (level 3)","Birthday Present and more"]],"203":[0,["Workshop","Swine pets (level 1)","White Elephant Bag"]],"277":[0,["Worm Habitat (hourly)","Bait Bag 01 and more"]],"1275":[3,[]],"1466":[1,["Garden Crate 01"]],"349":[1,["Critter pets (level 1)","Spring Basket 01",["found exploring","Whispering Creek",3378,3360,3023,3033,0.2667]]],"250":[1,["Bear pets (level 1)","Wishing Well","Large Chest 03"]],"283":[1,["Lemur pets (level 3)","Wishing Well","Bug Bag 01 and more"]],"185":[0,["Workshop","Seal pets (level 3)","Wishing Well"]],"778":[1,["Holger's Lunch Box"]],"1203":[1,["Garden Crate 01 and more","Exchange Center (when offered)"]],"86":[0,["Workshop","Baboon pets (level 3)","Wishing Well"]],"338":[0,["Quarry (rarely)","Armadillo pets (level 3)","Wishing Well"]],"135":[1,["Wishing Well",["caught at","Vast Ocean",136,136,121,121],["caught at","Small Island",153,153,128,128]]],"177":[1,["Seal pets (level 1)","Wishing Well","Corn Prize Bag"]],"505":[1,["Wishing Well","Lorn's Expedition Kit and more","Exchange Center (when offered)"]],"634":[0,["Kitchen","Fall Basket and more"]],"207":[1,["Penguin pets (level 1)","Wishing Well",["caught at","Vast Ocean",102,102,91,91]]],"599":[1,["Wishing Well","Bug Bag 01 and more",["found exploring","Jundland Desert",899,896,788,785,0.2667]]],"389":[1,["Wishing Well",["found exploring","Black Rock Canyon",8674,8800,7565,7459,0.3333]]],"84":[0,["Workshop","Capybara pets (level 3)","Wishing Well"]],"587":[0,["Workshop","Holger's Lunch Box and more"]],"1238":[1,["Buddy's Beach Bag and more","Exchange Center (when offered)"]],"289":[1,["Wishing Well",["found exploring","Misty Forest",175,175,133,133,0.3333]]],"409":[1,["Fox pets (level 3)"]],"258":[1,["Bird pets (level 3)","Wishing Well"]],"246":[1,["Bird pets (level 3)","Wishing Well"]],"213":[1,["Wishing Well",["found exploring","Cane Pole Ridge",1548,1279,1265,1048,0.2857]]],"810":[1,["Baba's Snack Pack and more"]],"1092":[1,["Beatrix's Booming Brawl Box 01 and more"]],"380":[1,["Wishing Well","Exchange Center (when offered)"]],"174":[1,[["caught at","Vast Ocean",68,68,60,60],["caught at","Emerald Beach",89,89,77,77]]],"147":[1,["Blue Dragon pets (level 1)","Wishing Well","Grab Bag 04"]],"149":[1,["Green Dragon pets (level 1)","Wishing Well","Grab Bag 04"]],"151":[1,["Green Dragon pets (level 3)","Wishing Well","Grab Bag 04"]],"153":[1,["Green Dragon pets (level 3)","Wishing Well","Grab Bag 04"]],"155":[1,["Blue Dragon pets (level 3)","Wishing Well","Grab Bag 04"]],"305":[0,["Workshop","Critter pets (level 3)","Corn Prize Bag and more"]],"600":[0,[["found exploring","Jundland Desert",33,33,23,23,0.2667]]],"478":[1,["Wishing Well",["caught at","Vast Ocean",2761,2761,2425,2425]]],"390":[1,["Seal pets (level 3)",["caught at","Small Island",287,287,240,240]]],"241":[1,["Wishing Well","Rosalie's Beach Tote","Exchange Center (when offered)"]],"268":[1,["Cat pets (level 6)","Large Chest 03","Exchange Center (when offered)"]],"282":[1,["Lemur pets (level 3)","Wishing Well","Bug Bag 01 and more"]],"273":[1,["Wishing Well"]],"331":[1,["Bear pets (level 1)","Wishing Well","Grab Bag 08"]],"339":[0,["Ironworks (rarely)","Armadillo pets (level 6)","Wishing Well"]],"251":[0,["Ironworks (rarely)","Armadillo pets (level 6)","Wishing Well"]],"284":[1,["Lemur pets (level 1)","Wishing Well","Bug Bag 01 and more"]],"243":[1,["Wishing Well",["found exploring","Small Spring",1100,1100,904,904,0.3333]]],"362":[1,["Lemur pets (level 3)","Wishing Well","Bug Bag 01 and more"]],"473":[1,["Wishing Well","Exchange Center (when offered)",["caught at","Emerald Beach",3596,3596,3114,3114]]],"679":[0,["Workshop","Wishing Well"]],"335":[1,["Bear pets (level 3)","Wishing Well","Grab Bag 08 and more"]],"168":[1,["Wishing Well",["found exploring","Highland Hills",1885,1893,1534,1531,0.25]]],"584":[1,["Beatrix's Booming Brawl Box 02 and more"]],"280":[1,["Wishing Well"]],"745":[1,["Cornucopia 02"]],"1293":[3,[]],"347":[1,["Bear pets (level 6)","Wishing Well","Borgen Bag 01 and more"]],"360":[1,["Wishing Well","Pillow Case 01 and more",["found exploring","Haunted House",1961,1955,1683,1686,0.375]]],"364":[1,["Pillow Case 01 and more",["found exploring","Haunted House",1967,1961,1679,1679,0.375]]],"263":[0,["Quarry (rarely)","Pet Rock pets (level 1)"]],"378":[1,["Capybara pets (level 3)",["caught at","Forest Pond",339,339,283,283],["found exploring","Sinking Swamp Exploring",507,508,445,445,0.4]]],"214":[1,["Wishing Well",["found exploring","Small Cave",862,673,695,542,0.4]]],"802":[3,[]]};
const FLEA_GOLD = {"511":10,"454":100,"510":25,"188":1,"512":5,"509":50,"123":1,"569":25,"170":1,"379":5,"1107":15,"44":1,"108":1,"1103":30,"242":5,"1314":50,"307":5,"471":50,"111":1,"113":1,"1339":50,"247":5,"750":10,"285":4,"107":2,"186":2,"215":5,"746":5,"591":1,"475":25,"883":275,"581":50,"212":3,"548":100,"26":1,"245":5,"348":5,"286":1,"1269":15,"194":1,"259":5,"479":10,"708":1,"831":10,"287":3,"140":8,"415":2,"1326":200,"710":75,"467":50,"159":2,"189":4,"262":5,"172":25,"462":10,"281":15,"161":3,"157":1,"695":15,"464":5,"351":20,"330":2,"334":4,"491":7,"112":10,"120":3,"203":2,"277":1,"1275":5,"1466":300,"349":10,"250":5,"283":5,"185":1,"778":5,"1203":20,"86":2,"338":3,"135":3,"177":10,"505":10,"634":1,"207":1,"599":10,"389":15,"84":1,"587":2,"1238":15,"289":1,"409":4,"258":5,"246":5,"213":5,"810":40,"1092":100,"380":50,"174":5,"147":100,"149":300,"151":500,"153":700,"155":900,"305":1,"600":1,"478":15,"390":5,"241":25,"268":25,"282":5,"273":5,"331":3,"339":3,"251":3,"284":2,"243":5,"362":6,"473":10,"679":4,"335":25,"168":5,"584":50,"280":5,"745":5,"1293":1300,"347":50,"360":25,"364":25,"263":1,"378":8,"214":5,"802":10};
const BUY_SILVER = {"449":189000,"257":42880,"66":6080,"20":18,"64":2960,"255":84000,"30":38,"14":47,"47":212,"22":50,"51":680,"395":3000,"38":1,"34":159,"28":29,"12":9,"410":9000,"49":267,"68":9360,"32":100,"631":200000,"1307":1050,"374":126000,"16":330,"60":1400,"888":1500,"70":19440,"18":3};
const RECIPES = {"1567":[[117,1],[283,3],[1578,1]],"787":[[91,75],[117,1]],"800":[[75,1],[95,2],[113,1],[244,1],[303,1],[387,3]],"126":[[54,1],[95,2]],"1576":[[854,1],[902,1],[905,1],[915,1],[925,1]],"1605":[[145,3],[303,1],[1547,1],[1552,2],[1562,1]],"1577":[[854,1],[908,1],[911,1],[915,1],[1116,1]],"379":[[44,40],[61,1],[117,1]],"1563":[[75,1],[901,1],[1568,1]],"901":[[855,2]],"125":[[41,1],[75,1],[95,1]],"508":[[86,20],[185,1]],"844":[[22,1],[35,1],[95,2]],"237":[[21,1],[22,1],[38,2],[40,1],[75,1]],"1423":[[163,15],[1379,30],[1420,1]],"1421":[[21,10],[163,10],[1379,35]],"1435":[[392,1],[844,1],[1379,2]],"1433":[[1379,4]],"1422":[[163,10],[1379,20]],"1211":[[321,5],[392,1]],"1420":[[42,25],[163,2],[1409,2]],"677":[[193,1],[537,1],[590,2]],"1400":[[166,1],[1366,1]],"1401":[[110,5],[254,1],[1366,10],[1390,10]],"1366":[[117,1],[1360,3]],"104":[[103,3]],"1395":[[122,1],[1366,1]],"1407":[[427,2],[1366,1]],"1404":[[145,3],[167,1],[1366,1]],"1417":[[1129,1],[1366,1],[1409,10]],"1390":[[163,1],[1366,1]],"1065":[[237,1],[409,1],[1066,1]],"1209":[[35,1],[285,1],[535,1],[1135,3]],"896":[[75,1],[81,1],[895,1]],"535":[[117,1],[171,3]],"895":[[171,3]],"540":[[122,1],[535,1]],"1410":[[535,1],[1129,1],[1409,10]],"899":[[163,1],[535,1]],"21":[[35,5]],"879":[[75,1],[113,1],[820,1]],"105":[[35,3],[42,2],[104,1]],"742":[[81,1],[163,1],[730,2],[731,2],[732,2],[733,2],[734,2]],"1580":[[368,1],[913,1],[920,1],[1094,1],[1575,1]],"129":[[21,1],[128,1]],"1399":[[166,1],[1365,1]],"1403":[[110,5],[163,10],[254,1],[1365,10]],"1365":[[117,1],[1358,3]],"1392":[[163,1],[1365,1]],"23":[[21,5],[22,1]],"1645":[[145,3],[912,2],[914,1]],"659":[[21,1],[72,1]],"660":[[85,25],[305,1],[659,1]],"1565":[[236,1],[387,10],[822,1],[823,1]],"1566":[[302,1],[675,1],[1094,1],[1565,1],[1567,1]],"1596":[[80,2],[1565,10],[1579,1]],"1659":[[75,1],[401,1],[403,5],[404,5]],"978":[[21,12],[104,10],[145,25],[178,10],[328,4],[598,6],[601,25]],"615":[[21,4],[38,10],[75,5],[193,2],[303,100],[314,10]],"1562":[[856,1],[909,1],[917,1]],"1579":[[35,2],[144,1],[145,2]],"408":[[402,3],[403,3],[404,3],[405,3],[406,3],[407,3],[409,1],[416,1]],"481":[[18,10],[23,1],[191,7],[192,4]],"1409":[[1381,3]],"122":[[95,1],[110,2]],"315":[[35,2],[41,1],[78,1],[94,1],[95,1],[163,1],[339,4],[340,1]],"1553":[[1540,2]],"681":[[177,3],[251,3],[339,2],[592,2],[593,3],[598,10]],"637":[[22,25],[177,1],[178,25]],"846":[[65,3],[788,5],[845,2]],"629":[[65,8],[117,1],[628,1]],"585":[[22,2],[95,2],[108,1],[303,3],[392,2]],"1442":[[187,20],[188,2],[392,1]],"921":[[40,1],[75,1],[820,1],[903,1],[904,1]],"1574":[[75,1],[1568,1],[1573,1]],"1591":[[95,1],[923,1],[1562,1]],"1589":[[75,10],[409,1],[923,2],[1066,1],[1584,1]],"146":[[75,1],[95,1],[143,1]],"143":[[40,2],[142,2]],"680":[[78,1],[145,2],[594,1],[597,25],[600,8],[679,1]],"685":[[145,20],[176,1],[341,1],[392,50],[592,1],[597,12],[677,1],[680,1],[681,1],[682,1],[683,1],[684,1]],"1568":[[40,1],[95,1],[1564,1]],"492":[[78,1],[95,1],[236,1],[302,2]],"1647":[[22,4],[591,4],[901,4],[1564,4]],"106":[[21,3],[38,6],[42,1],[104,2]],"1642":[[1120,2],[1575,2],[1607,1]],"1571":[[903,1],[1380,1],[1562,1]],"736":[[38,8],[110,4],[163,8],[203,1],[254,6],[303,50],[536,1]],"1136":[[78,4],[213,1],[215,2],[303,12],[342,4],[392,8],[601,4]],"474":[[75,2],[110,2],[303,15],[427,4]],"393":[[22,4],[75,3],[303,5],[392,6]],"737":[[35,9],[110,1],[163,5],[535,1]],"1439":[[890,25],[1129,1],[1135,2]],"301":[[22,1],[35,2],[95,3]],"1328":[[75,2],[80,2],[281,2],[300,1],[392,4]],"774":[[38,32],[78,8],[303,80],[629,1],[759,1]],"817":[[75,8],[145,4],[177,4],[392,4],[537,3],[592,1],[826,5]],"1089":[[21,4],[38,4],[78,3],[286,25],[387,5]],"194":[[22,4],[170,1],[193,2]],"1586":[[75,1],[95,1],[927,1]],"927":[[926,2]],"885":[[110,10],[193,10],[251,6],[338,4],[342,4],[392,10],[590,4],[684,1],[842,10],[843,2]],"341":[[145,20],[339,7],[342,1]],"717":[[38,3],[236,1],[314,3],[538,1],[697,1]],"653":[[44,25],[61,25],[62,25],[117,1],[120,25],[586,5]],"1184":[[40,2000],[75,2000],[145,2000],[203,500],[1183,5]],"316":[[75,1],[95,1],[317,1]],"1602":[[35,1],[75,2],[110,4],[318,1]],"317":[[40,1],[318,2]],"1441":[[38,120],[236,1],[303,120]],"117":[[40,1],[78,1]],"1094":[[78,3],[102,1],[145,1]],"78":[[40,1],[77,2]],"1424":[[22,3],[95,2],[117,1],[976,2],[1359,4]],"1428":[[41,1],[1380,1],[1425,1]],"1431":[[175,1],[1380,1],[1425,1]],"1429":[[143,1],[1380,1],[1425,1]],"1430":[[317,1],[1380,1],[1425,1]],"1434":[[264,1],[1380,1],[1425,1]],"1427":[[80,1],[1380,1],[1425,1]],"1426":[[94,1],[1380,1],[1425,1]],"1130":[[35,88],[36,11],[81,10],[145,10],[164,88],[203,5],[236,1],[392,88],[736,1],[1065,8],[1066,1]],"112":[[117,1],[120,200]],"1208":[[35,1],[203,1],[285,1],[1135,3]],"350":[[110,5],[163,10],[203,10],[254,1]],"82":[[74,1],[75,1],[81,1]],"203":[[52,6],[117,1]],"1595":[[392,2],[824,2]],"1569":[[75,1],[95,1],[824,1]],"74":[[52,3]],"414":[[203,1],[427,2]],"204":[[22,3],[127,1],[203,1]],"1412":[[203,1],[1129,1],[1409,10]],"976":[[163,1],[203,1]],"236":[[21,1],[22,1],[75,1]],"1066":[[36,1],[75,2],[145,2],[236,1],[844,1]],"671":[[253,4]],"1537":[[110,3],[145,4],[1113,3],[1115,1]],"687":[[289,6],[319,6],[392,1],[402,3],[403,3],[404,3],[405,3],[406,3],[407,3],[409,1]],"165":[[35,1],[95,2],[163,1],[164,1]],"1597":[[81,1],[110,1],[163,1],[164,3],[1578,1]],"217":[[22,5],[38,7],[40,2]],"1646":[[145,2],[841,2],[923,2],[1564,2]],"388":[[35,6],[75,2],[117,2],[387,1]],"185":[[117,1],[499,3]],"169":[[147,1],[148,1],[149,1],[150,1],[151,1],[152,1],[153,1],[154,1],[155,1],[156,1]],"130":[[22,3],[40,1]],"95":[[22,2],[40,1]],"265":[[40,6],[95,1],[145,2],[264,1]],"264":[[40,1],[263,2]],"1599":[[75,7],[80,1],[94,3],[143,3],[1380,1]],"682":[[178,3],[536,1],[593,1],[600,2],[601,5]],"1643":[[22,2],[822,2],[913,1],[924,1]],"260":[[21,6],[38,8]],"368":[[22,3],[95,1],[103,1],[117,1],[163,2]],"500":[[95,25],[194,25]],"220":[[221,1],[222,1],[223,1],[224,1],[225,1],[226,1],[227,1],[228,1],[229,1],[230,1]],"166":[[95,4],[110,2],[163,2]],"841":[[110,3],[843,1],[844,1]],"118":[[75,1],[81,1],[110,1]],"1329":[[75,1],[109,2],[110,3],[843,1],[845,2]],"239":[[95,1],[110,2],[163,2]],"110":[[109,2]],"124":[[75,1],[80,1],[95,1]],"86":[[62,6],[117,1]],"837":[[41,1],[54,1],[94,1],[176,1],[368,1]],"79":[[21,3],[22,1],[78,1]],"628":[[21,10],[23,1],[38,5],[592,1],[598,6]],"176":[[179,3]],"340":[[145,40],[215,3],[251,5],[327,1],[338,25],[339,10],[341,2]],"216":[[21,1],[22,3],[78,1],[95,1]],"1260":[[110,2],[163,3],[171,10],[281,1]],"1095":[[26,25],[322,1],[629,1],[1094,1]],"678":[[38,2],[103,5],[593,1],[601,12]],"1495":[[285,1],[1135,1],[1366,1],[1396,1]],"75":[[43,3]],"195":[[40,1],[41,1],[75,3],[95,1],[143,2]],"842":[[21,1],[38,1]],"1440":[[38,24],[303,80],[1066,1]],"1573":[[202,1],[907,1],[1567,1]],"1396":[[35,1],[285,1],[1135,3],[1363,1]],"1363":[[117,1],[1354,4]],"84":[[61,6],[117,1]],"1406":[[427,2],[1363,1]],"1413":[[1129,1],[1363,1],[1409,10]],"1388":[[163,1],[1363,1]],"1600":[[236,1],[264,1],[1575,2]],"1587":[[927,1],[1380,1],[1425,1]],"713":[[712,2]],"775":[[467,2]],"587":[[117,1],[586,10]],"683":[[117,1],[314,5],[596,30]],"196":[[95,1],[100,1],[163,1]],"1552":[[1541,2]],"1578":[[40,10],[103,5],[236,1],[1579,1]],"820":[[21,1],[22,2],[40,1],[75,1]],"725":[[145,10],[177,2],[178,25]],"1510":[[178,1],[826,1],[1511,1]],"1137":[[145,2],[595,4],[826,1]],"1603":[[64,2],[163,4],[289,4],[374,2],[787,1]],"900":[[21,1],[75,1],[95,1],[145,2],[178,1]],"1598":[[40,1],[1575,1]],"1575":[[22,1],[178,1],[1567,1],[1572,1]],"712":[[116,1],[629,1]],"754":[[38,4],[48,8],[392,4],[597,8],[679,1]],"1590":[[117,1],[314,1],[929,1],[1578,1]],"684":[[22,10],[213,1],[591,1],[593,1],[597,5]],"1419":[[203,2],[236,1],[535,2],[536,2],[1364,2],[1409,25],[1432,2]],"539":[[166,1],[537,1]],"1207":[[35,1],[285,1],[537,1],[1135,3]],"83":[[73,1],[75,1],[81,1]],"537":[[53,10],[117,1]],"73":[[53,3]],"1415":[[537,1],[1129,1],[1409,10]],"977":[[163,1],[537,1]],"1115":[[1114,2]],"1582":[[23,1],[128,1],[145,2],[924,1]],"1335":[[23,1],[75,4],[933,5]],"1131":[[23,5],[75,3],[128,50],[387,50],[536,5]],"1210":[[35,1],[285,1],[536,1],[1135,3]],"898":[[75,1],[81,1],[897,1]],"536":[[117,1],[320,2]],"897":[[320,3]],"1336":[[427,2],[536,1]],"538":[[127,1],[145,3],[536,1]],"1411":[[536,1],[1129,1],[1409,10]],"760":[[36,6],[38,16],[110,3],[145,8],[536,4]],"788":[[163,1],[536,1]],"1601":[[788,1],[899,1],[976,1],[977,1],[1129,8],[1388,1],[1389,1],[1391,1],[1392,1]],"1564":[[178,1],[821,2]],"1572":[[178,1],[906,2]],"1588":[[178,1],[914,1],[932,1],[1575,1],[1582,1]],"1330":[[109,4],[145,4],[1329,1]],"193":[[163,3]],"96":[[75,1],[94,1],[95,1]],"94":[[40,1],[93,2]],"1128":[[110,8],[165,2],[326,1],[788,4],[843,1],[844,2],[845,4],[899,4],[976,4],[1094,3]],"1133":[[254,5],[1129,3]],"305":[[236,1],[304,50]],"387":[[110,1],[202,5]],"326":[[35,2],[38,1],[40,1],[95,1],[145,2]],"1327":[[90,1],[97,1],[100,10],[101,1],[264,2],[392,4],[427,4],[473,1]],"1129":[[113,1],[163,1],[844,1]],"249":[[75,1],[95,1],[248,1]],"77":[[76,2]],"248":[[102,3]],"1583":[[912,1],[1584,1]],"776":[[75,3],[117,1],[219,1],[303,2],[387,2]],"1332":[[21,24],[23,1],[36,12],[38,120],[79,1],[193,12],[260,1],[303,20],[590,4],[1133,4],[1336,4]],"238":[[21,1],[22,2],[40,1],[75,1]],"1135":[[285,3],[362,2],[628,1]],"595":[[103,5],[178,1],[236,1],[601,3]],"428":[[35,3],[75,1],[78,1],[411,1]],"1132":[[110,5],[128,24],[303,20],[427,32],[1066,1]],"411":[[19,1],[40,5],[103,2],[412,10],[414,1]],"1607":[[23,1],[110,1],[163,1],[236,1],[903,2]],"1334":[[75,4],[110,4],[599,12],[611,6],[1129,1]],"679":[[591,10],[678,1]],"675":[[113,1],[163,1],[237,1]],"1585":[[41,1],[54,1],[80,1],[94,1],[102,1],[143,1],[202,17],[264,1],[317,1],[591,2],[901,1],[903,1],[904,1],[912,1],[927,1],[1112,1],[1552,1]],"843":[[145,1],[178,2],[236,1]],"1111":[[75,2],[145,5],[820,1],[927,1]],"592":[[145,2],[178,2],[595,4]],"759":[[36,1],[78,2],[145,50],[535,2],[593,1],[595,2]],"392":[[22,10],[40,1],[144,1]],"145":[[22,10],[78,1],[144,1]],"743":[[260,2],[592,2],[595,2]],"1425":[[75,2],[1358,1],[1359,2]],"1644":[[127,1],[821,4],[916,1]],"1584":[[144,1],[916,1]],"456":[[40,2],[75,2],[145,1],[163,2],[303,4]],"55":[[22,2],[36,6],[38,6]],"922":[[303,1],[595,1],[820,1],[918,1]],"167":[[22,6],[36,1],[38,6]],"300":[[22,2],[75,1],[110,1],[145,1]],"1452":[[37,1],[933,1],[1299,1]],"825":[[117,1],[163,1],[373,6]],"1581":[[913,1],[1562,1],[1568,1]],"1352":[[763,1],[764,1],[765,1],[769,1],[770,1],[771,1],[784,1],[979,1],[980,1],[981,1],[982,1],[983,1],[1449,1],[1450,1],[1451,1]],"1418":[[203,1],[427,6],[535,1],[536,1],[537,1],[1363,1],[1364,1]],"1604":[[40,4],[1432,4]],"1432":[[237,1],[1382,1]],"252":[[22,12],[36,6],[38,22]],"163":[[35,1],[128,2]],"1342":[[203,1],[254,1],[427,12],[536,1],[1129,1]],"76":[[178,1],[202,1]],"1506":[[145,1],[215,1],[236,1],[536,1],[593,1]],"1437":[[11,7],[13,7],[15,2],[19,7],[27,7],[29,7],[59,2],[117,1],[163,2],[164,2],[450,15]],"328":[[21,12],[38,14]],"1402":[[110,5],[163,10],[254,1],[1387,10]],"1387":[[117,1],[1386,5]],"81":[[42,3]],"1394":[[122,1],[1387,1]],"1408":[[427,2],[1387,1]],"1416":[[1129,1],[1387,1],[1409,10]],"1389":[[163,1],[1387,1]],"1648":[[167,2],[202,4],[1573,3]],"121":[[117,1],[120,100]],"240":[[53,10],[110,2],[163,3]],"1511":[[22,1],[35,2],[145,1],[177,1],[595,3]],"72":[[21,10],[22,4],[38,10]],"455":[[22,2],[35,4],[52,1],[163,2]],"37":[[36,6],[38,6]],"845":[[35,1],[844,1]],"1534":[[35,4],[36,1],[594,1],[595,8],[842,4]],"36":[[21,4],[38,4]],"127":[[22,1],[36,1],[38,4]],"894":[[35,1],[108,1],[163,2]],"299":[[21,1],[22,2],[163,4]],"738":[[21,8],[36,1],[38,12]],"594":[[145,1],[178,5]],"613":[[213,1],[227,1],[315,1],[342,3],[597,50],[600,50],[612,1]],"427":[[163,4]],"1398":[[166,1],[1364,1]],"1397":[[35,1],[285,1],[1135,3],[1364,1]],"1364":[[117,1],[1357,4]],"1393":[[122,1],[1364,1]],"1405":[[427,2],[1364,1]],"1414":[[1129,1],[1364,1],[1409,10]],"1391":[[163,1],[1364,1]],"1163":[[103,2],[128,50],[536,5],[1135,5]]};
const FISH = [17,24,25,39,45,56,57,58,63,87,88,89,90,97,98,99,100,101,107,114,115,119,131,132,133,134,136,138,139,140,141,173,174,198,199,200,201,205,206,207,211,231,232,233,234,268,269,270,271,306,307,308,309,310,311,312,457,458,459,460,461,462,463,464,465,466,569,570,574,575,576,577,578,579,580,688,689,690,691,692,693,694,695,696,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960,961,1041,1155,1240,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1378,1383,1384,1385,1465,1480,1494,1517,1608,1609,1661,1662,1663];
const QUESTS = {"Pie Inversion Experimentation V":[7563467,"Rosalie","Pie Inversion Experimentation IV","Tower level 100; Farming, Fishing, Crafting, Exploring 99"],"Pie Inversion Experimentation IV":[7563466,"Rosalie","Pie Inversion Experimentation III","Tower level 100; Farming, Fishing, Crafting, Exploring 99"],"Pie Inversion Experimentation III":[7563465,"Rosalie","Pie Inversion Experimentation II","Tower level 100; Farming, Fishing, Crafting, Exploring 99"],"Pie Inversion Experimentation II":[7563464,"Rosalie","Pie Inversion Experimentation I","Tower level 100; Farming, Fishing, Crafting, Exploring 99"],"Pie Inversion Experimentation I":[7563463,"Rosalie","","Tower level 100; Farming, Fishing, Crafting, Exploring 99"],"Corn of Interest Part 15":[3318637,"????","Corn of Interest Part 14","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Corn of Interest Part 14":[3318636,"????","Corn of Interest Part 13","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Corn of Interest Part 13":[3308090,"????","Corn of Interest Part 12","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Corn of Interest Part 12":[3308089,"????","Corn of Interest Part 11","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Corn of Interest Part 11":[3308088,"????","Corn of Interest Part 10","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Corn of Interest Part 10":[3308087,"????","Corn of Interest Part 09","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Corn of Interest Part 09":[3308086,"????","Corn of Interest Part 08","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Corn of Interest Part 08":[3308085,"????","Corn of Interest Part 07","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Corn of Interest Part 07":[3308084,"????","Corn of Interest Part 06","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Corn of Interest Part 06":[3308083,"????","Corn of Interest Part 05","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Corn of Interest Part 05":[3308082,"????","Corn of Interest Part 04","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Corn of Interest Part 04":[3308081,"????","Corn of Interest Part 03","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Corn of Interest Part 03":[3308080,"????","Corn of Interest Part 02","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Corn of Interest Part 02":[3308079,"????","Corn of Interest Part 01","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Corn of Interest Part 01":[3306207,"????","","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Spirit of the Cards IV":[7703453,"George","Spirit of the Cards III","Farming, Fishing, Crafting, Exploring 99"],"Spirit of the Cards III":[7703452,"George","Spirit of the Cards II","Farming, Fishing, Crafting, Exploring 99"],"Spirit of the Cards II":[7703451,"George","Spirit of the Cards I","Farming, Fishing, Crafting, Exploring 99"],"Spirit of the Cards I":[7703450,"George","Secretly A Society Summons You XII","Farming, Fishing, Crafting, Exploring 99"],"Secretly A Society Summons You XII":[3778766,"Buddy","Secretly A Society Summons You XI","Buddy at friendship 50"],"Secretly A Society Summons You XI":[3769948,"Buddy","Secretly A Society Summons You X","Buddy at friendship 50"],"Secretly A Society Summons You X":[3767981,"Buddy","Secretly A Society Summons You IX","Buddy at friendship 50"],"Secretly A Society Summons You IX":[3768372,"Buddy","Secretly A Society Summons You VIII","Buddy at friendship 50"],"Secretly A Society Summons You VIII":[3767953,"Buddy","Secretly A Society Summons You VII","Buddy at friendship 50"],"Secretly A Society Summons You VII":[3766101,"Buddy","Secretly A Society Summons You VI","Buddy at friendship 50"],"Secretly A Society Summons You VI":[3765653,"Buddy","Secretly A Society Summons You V","Buddy at friendship 50"],"Secretly A Society Summons You V":[3756310,"Buddy","Secretly A Society Summons You IV","Buddy at friendship 50"],"Secretly A Society Summons You IV":[3756195,"Buddy","Secretly A Society Summons You III","Buddy at friendship 50"],"Secretly A Society Summons You III":[3755462,"Buddy","Secretly A Society Summons You II","Buddy at friendship 50"],"Secretly A Society Summons You II":[3755407,"Buddy","Secretly A Society Summons You I","Buddy at friendship 50"],"Secretly A Society Summons You I":[3755097,"Buddy","","Buddy at friendship 50"],"Belt out of Shape VI":[7462462,"Holger","Belt out of Shape V","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Belt out of Shape V":[7462461,"Holger","Belt out of Shape IV","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Belt out of Shape IV":[7462460,"Holger","Belt out of Shape III","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Belt out of Shape III":[7462459,"Holger","Belt out of Shape II","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Belt out of Shape II":[7462458,"Holger","Belt out of Shape I","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"Belt out of Shape I":[7462457,"Holger","","Farming, Fishing, Crafting, Exploring 99; Tower level 1"],"A Slime Covered Wish II":[7556969,"Goostav","A Slime Covered Wish I","Goostav at friendship 80; Farming 99"],"A Slime Covered Wish I":[7556965,"Goostav","","Goostav at friendship 80; Farming 99"],"Effigy of Friendship":[7514015,"Buddy","","Buddy at friendship 90"],"Archeology Requires Knowhow XVII":[7520175,"Lorn","Archeology Requires Knowhow XVI","Lorn at friendship 60"],"Archeology Requires Knowhow XVI":[7518542,"Lorn","Archeology Requires Knowhow XV","Lorn at friendship 60"],"Archeology Requires Knowhow XV":[7517701,"Lorn","Archeology Requires Knowhow XIV","Lorn at friendship 60"],"Archeology Requires Knowhow XIV":[7517700,"Lorn","Archeology Requires Knowhow XIII","Lorn at friendship 60"],"Archeology Requires Knowhow XIII":[7517699,"Lorn","Archeology Requires Knowhow XII","Lorn at friendship 60"],"Archeology Requires Knowhow XII":[7517698,"Lorn","Archeology Requires Knowhow XI","Lorn at friendship 60"],"Archeology Requires Knowhow XI":[7517697,"Lorn","Archeology Requires Knowhow X","Lorn at friendship 60"],"Archeology Requires Knowhow X":[7517693,"Lorn","Archeology Requires Knowhow IX","Lorn at friendship 60"],"Archeology Requires Knowhow IX":[7515003,"Lorn","Archeology Requires Knowhow VIII","Lorn at friendship 60"],"Archeology Requires Knowhow VIII":[7515002,"Lorn","Archeology Requires Knowhow VII","Lorn at friendship 60"],"Archeology Requires Knowhow VII":[7514986,"Lorn","Archeology Requires Knowhow VI","Lorn at friendship 60"],"Archeology Requires Knowhow VI":[7514835,"Lorn","Archeology Requires Knowhow V","Lorn at friendship 60"],"Archeology Requires Knowhow V":[7514238,"Lorn","Archeology Requires Knowhow IV","Lorn at friendship 60"],"Archeology Requires Knowhow IV":[7514237,"Lorn","Archeology Requires Knowhow III","Lorn at friendship 60"],"Archeology Requires Knowhow III":[7514221,"Lorn","Archeology Requires Knowhow II","Lorn at friendship 60"],"Archeology Requires Knowhow II":[7463234,"Lorn","Archeology Requires Knowhow I","Lorn at friendship 60"],"Archeology Requires Knowhow I":[7462786,"Lorn","","Lorn at friendship 60"],"Look, A Secret Temple":[7520179,"Lorn","Archeology Requires Knowhow XVII","Lorn at friendship 60"],"A Way Forward XI":[425,"Captain Thomas","A Way Forward X","Exploring 58; Farming 50; Fishing, Crafting 45"],"A Way Forward X":[424,"Captain Thomas","A Way Forward IX","Exploring 58; Farming 50; Fishing, Crafting 45"],"A Way Forward IX":[423,"Captain Thomas","A Way Forward VIII","Exploring 55; Farming 50; Fishing, Crafting 45"],"A Way Forward VIII":[422,"Captain Thomas","A Way Forward VII","Exploring 50; Farming 45; Fishing, Crafting 35"],"A Way Forward VII":[421,"Captain Thomas","A Way Forward VI","Exploring 50; Farming 45; Fishing, Crafting 35"],"A Way Forward VI":[420,"Captain Thomas","A Way Forward V","Exploring 50; Farming 45; Fishing, Crafting 35"],"A Way Forward V":[419,"Captain Thomas","A Way Forward IV","Exploring 45; Farming 40; Fishing, Crafting 30"],"A Way Forward IV":[418,"Captain Thomas","A Way Forward III","Exploring 45; Farming 40; Fishing, Crafting 30"],"A Way Forward III":[417,"Captain Thomas","A Way Forward II","Exploring 40; Farming 30; Fishing, Crafting 20"],"A Way Forward II":[416,"Captain Thomas","A Way Forward I","Exploring 40; Farming 30; Fishing, Crafting 20"],"A Way Forward I":[415,"Captain Thomas","Lorn's Advice V","Exploring 40; Farming 30; Fishing, Crafting 20"],"Lorn's Advice V":[212,"Lorn","Lorn's Advice IV","Exploring 5"],"Lorn's Advice IV":[96,"Lorn","Lorn's Advice III",""],"Lorn's Advice III":[97,"Lorn","Lorn's Advice II",""],"Lorn's Advice II":[95,"Lorn","Lorn's Advice I",""],"Lorn's Advice I":[94,"Lorn","Welcome to your Farm",""],"Welcome to your Farm":[93,"Lorn","",""],"Fitness Friends Fit Forever III":[7517233,"Gary Bearson V","Fitness Friends Fit Forever II","Gary Bearson V at friendship 80"],"Fitness Friends Fit Forever II":[7517232,"Gary Bearson V","Fitness Friends Fit Forever I","Gary Bearson V at friendship 80"],"Fitness Friends Fit Forever I":[7514214,"Gary Bearson V","","Gary Bearson V at friendship 80"],"The Fall of Water VI":[1894913,"Thomas","The Fall of Water V","Fishing 90"],"The Fall of Water V":[1894891,"Zho?","The Fall of Water IV","Fishing 90"],"The Fall of Water IV":[1894764,"Echo of Zho","The Fall of Water III","Fishing 90"],"The Fall of Water III":[1894706,"Not Thomas","The Fall of Water II","Fishing 90"],"The Fall of Water II":[1894582,"Thomas?","The Fall of Water I","Fishing 90"],"The Fall of Water I":[1894542,"Thomas","A Wall In The Way XV","Fishing 90"],"A Wall In The Way XV":[1894415,"Thomas","A Wall In The Way XIV","Fishing 90"],"A Wall In The Way XIV":[1894168,"Star Meerif","A Wall In The Way XIII","Fishing 90"],"A Wall In The Way XIII":[1894047,"Thomas","A Wall In The Way XII","Fishing 90"],"A Wall In The Way XII":[1894010,"Cecil","A Wall In The Way XI","Fishing 90"],"A Wall In The Way XI":[1893958,"Thomas","A Wall In The Way X","Fishing 90"],"A Wall In The Way X":[1893846,"Lorn","A Wall In The Way IX","Fishing 90"],"A Wall In The Way IX":[1893821,"Star Meerif","A Wall In The Way VIII","Fishing 90"],"A Wall In The Way VIII":[1893688,"Thomas","A Wall In The Way VII","Fishing 90"],"A Wall In The Way VII":[1930152,"Thomas","A Wall In The Way VI","Fishing 90"],"A Wall In The Way VI":[1893648,"Thomas","A Wall In The Way V",""],"A Wall In The Way V":[1893638,"Thomas","A Wall In The Way IV","Fishing 90"],"A Wall In The Way IV":[1893628,"Thomas","A Wall In The Way III","Fishing 90"],"A Wall In The Way III":[1893597,"Lorn","A Wall In The Way II","Fishing 90"],"A Wall In The Way II":[1893533,"Lorn","A Wall In The Way I","Fishing 90"],"A Wall In The Way I":[1893466,"Lorn","Intruders Beware XI","Farming 91; Fishing 90"],"Intruders Beware XI":[958,"Buddy","Intruders Beware X","Fishing 80"],"Intruders Beware X":[957,"Holger","Intruders Beware IX","Fishing 80"],"Intruders Beware IX":[956,"Buddy","Intruders Beware VIII","Fishing 80"],"Intruders Beware VIII":[955,"Holger","Intruders Beware VII","Fishing 80"],"Intruders Beware VII":[954,"Holger","Intruders Beware VI","Fishing 80"],"Intruders Beware VI":[953,"Holger","Intruders Beware V","Fishing 80"],"Intruders Beware V":[952,"Holger","Intruders Beware IV","Fishing 80"],"Intruders Beware IV":[951,"Holger","Intruders Beware III","Fishing 80"],"Intruders Beware III":[950,"Lorn","Intruders Beware II","Fishing 80"],"Intruders Beware II":[949,"Holger","Intruders Beware I","Fishing 80"],"Intruders Beware I":[948,"Holger","Islands Are Hard To Catch XI","Fishing 80"],"Islands Are Hard To Catch XI":[223,"Thomas","Islands Are Hard To Catch X","Fishing 70"],"Islands Are Hard To Catch X":[222,"Thomas","Islands Are Hard To Catch IX","Fishing 70"],"Islands Are Hard To Catch IX":[221,"Lorn","Islands Are Hard To Catch VIII","Fishing 68"],"Islands Are Hard To Catch VIII":[220,"Lorn","Islands Are Hard To Catch VII","Fishing 68"],"Islands Are Hard To Catch VII":[219,"Thomas","Islands Are Hard To Catch VI","Fishing 68"],"Islands Are Hard To Catch VI":[218,"Thomas","Islands Are Hard To Catch V","Fishing 68"],"Islands Are Hard To Catch V":[217,"Thomas","Islands Are Hard To Catch IV","Fishing 68"],"Islands Are Hard To Catch IV":[216,"Thomas","Islands Are Hard To Catch III","Fishing 68"],"Islands Are Hard To Catch III":[215,"Thomas","Islands Are Hard To Catch II","Fishing 68"],"Islands Are Hard To Catch II":[214,"Thomas","Islands Are Hard To Catch I","Fishing 68"],"Islands Are Hard To Catch I":[213,"Thomas","","Fishing 68"],"Bust A Ghost":[5633966,"ROOMBA","Let’s Do The Time Warp V",""],"Let’s Do The Time Warp V":[1308640,"Star Meerif","Let’s Do The Time Warp IV",""],"Let’s Do The Time Warp IV":[1308567,"Star Meerif","Let’s Do The Time Warp III",""],"Let’s Do The Time Warp III":[1288202,"Star Meerif","Let’s Do The Time Warp II",""],"Let’s Do The Time Warp II":[1287079,"Star Meerif","Let’s Do The Time Warp I",""],"Let’s Do The Time Warp I":[1286943,"Star Meerif","Tricks Not Treats IV",""],"Tricks Not Treats IV":[330,"Buddy","Tricks Not Treats III",""],"Tricks Not Treats III":[329,"Admiral Buddy Robinson Piratus","Tricks Not Treats II",""],"Tricks Not Treats II":[328,"Captain One-eyed Buddy","Tricks Not Treats I",""],"Tricks Not Treats I":[327,"Buddy R. Pirate","Frog Got Your Tongue III",""],"Frog Got Your Tongue III":[326,"Ribbit","Frog Got Your Tongue II",""],"Frog Got Your Tongue II":[325,"Ribbit","Frog Got Your Tongue I",""],"Frog Got Your Tongue I":[324,"Ribbit","Pyramid Scheme III",""],"Pyramid Scheme III":[312,"Mummy","Pyramid Scheme II","Farming 5"],"Pyramid Scheme II":[311,"Mummy","Pyramid Scheme I","Farming 5"],"Pyramid Scheme I":[310,"Mummy","","Farming 5"],"Strange Stones Exigent":[124,"Lorn","Strange Stones X","Exploring 60"],"Strange Stones X":[123,"Beatrix","Strange Stones IX","Exploring 60; Fishing 50"],"Strange Stones IX":[122,"Beatrix","Strange Stones VIII","Exploring 60; Fishing 30"],"Strange Stones VIII":[121,"Beatrix","Strange Stones VII","Exploring 60; Fishing 10"],"Strange Stones VII":[120,"Beatrix","Strange Stones VI","Exploring 60; Farming 16"],"Strange Stones VI":[119,"Beatrix","Strange Stones V","Exploring 60; Farming 14"],"Strange Stones V":[118,"Beatrix","Strange Stones IV","Exploring 60; Farming 8"],"Strange Stones IV":[117,"Beatrix","Strange Stones III","Exploring 60"],"Strange Stones III":[116,"Beatrix","Strange Stones II","Exploring 60"],"Strange Stones II":[114,"Beatrix","Strange Stones I","Exploring 60"],"Strange Stones I":[113,"Beatrix","Lorn's Advice IV","Exploring 50"],"Shoveling Snow X":[1737396,"Santa","Shoveling Snow IX","Exploring 20"],"Shoveling Snow IX":[619,"Cecil","Shoveling Snow VIII","Exploring 20"],"Shoveling Snow VIII":[618,"Cecil","Shoveling Snow VII","Exploring 20"],"Shoveling Snow VII":[617,"Cecil","Shoveling Snow VI","Exploring 20; Crafting 7"],"Shoveling Snow VI":[616,"Cecil","Shoveling Snow V - A","Exploring 10; Crafting 5"],"Shoveling Snow V - A":[614,"Cecil","Shoveling Snow IV - A","Farming, Fishing, Crafting, Exploring 5"],"Shoveling Snow IV - A":[611,"Lorn","Shoveling Snow III - A","Farming, Fishing, Crafting, Exploring 5"],"Shoveling Snow III - A":[608,"Beatrix","Shoveling Snow II - A","Exploring 10; Farming, Fishing, Crafting 5"],"Shoveling Snow II - A":[605,"Borgen","Shoveling Snow I - C","Farming, Fishing, Crafting, Exploring 5"],"Shoveling Snow I - C":[596,"Borgen","Blizzard Warning IV - C","Farming, Fishing, Crafting, Exploring 5"],"Blizzard Warning IV - C":[588,"Thomas","Blizzard Warning III - A","Farming, Fishing, Crafting, Exploring 5"],"Blizzard Warning III - A":[483,"Holger","Blizzard Warning II - A","Farming, Fishing, Crafting, Exploring 5"],"Blizzard Warning II - A":[481,"Cecil","Blizzard Warning I","Farming, Fishing, Crafting, Exploring 5"],"Blizzard Warning I":[480,"Lorn","","Farming, Fishing, Crafting, Exploring 5"],"Eggstremely Delicious II":[3306959,"Mariya","Eggstremely Delicious I",""],"Eggstremely Delicious I":[3306880,"Mariya","","Farming, Fishing, Crafting, Exploring 60"],"My Cabbages XX":[3958722,"Baba Gec","My Cabbages XIX","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages XIX":[3958718,"Baba Gec","My Cabbages XVIII","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages XVIII":[3958717,"Baba Gec","My Cabbages XVII","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages XVII":[3958716,"Baba Gec","My Cabbages XVI","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages XVI":[3958670,"Baba Gec","My Cabbages XV","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages XV":[3958669,"Baba Gec","My Cabbages XIV","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages XIV":[3958668,"Baba Gec","My Cabbages XIII","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages XIII":[3958664,"Baba Gec","My Cabbages XII","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages XII":[3958663,"Baba Gec","My Cabbages XI","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages XI":[3958662,"Baba Gec","My Cabbages X","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages X":[3958658,"Baba Gec","My Cabbages IX","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages IX":[3958657,"Baba Gec","My Cabbages VIII","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages VIII":[3958632,"Baba Gec","My Cabbages VII","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages VII":[3958631,"Baba Gec","My Cabbages VI","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages VI":[3958624,"Baba Gec","My Cabbages V","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages V":[3958617,"Baba Gec","My Cabbages IV","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages IV":[3958616,"Baba Gec","My Cabbages III","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages III":[3958615,"Baba Gec","My Cabbages II","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages II":[3946494,"Baba Gec","My Cabbages I","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"My Cabbages I":[3946454,"Baba Gec","","Farming, Fishing, Crafting, Exploring 99; Cooking, Tower 25"],"Don't Nog It Until You Try It":[7515509,"Mariya","","Exploring 30; Cooking 10"],"Sweet Tooth III":[7539165,"George","Sweet Tooth II","George at friendship 72; Farming 85; Cooking 5"],"Sweet Tooth II":[7539161,"George","Sweet Tooth I","George at friendship 71; Farming 85; Cooking 5"],"Sweet Tooth I":[7539160,"George","","George at friendship 70; Farming 85; Cooking 5"],"Cake It Or Not III":[7559372,"Thomas","Cake It Or Not II","Farming 85; Cooking 10"],"Cake It Or Not II":[7559371,"Thomas","Cake It Or Not I","Farming 85; Cooking 10"],"Cake It Or Not I":[7559370,"Thomas","","Farming 85; Cooking 10"],"Ma’s Favorite Things V":[7563655,"Cid","Ma’s Favorite Things IV","Cid at friendship 30"],"Ma’s Favorite Things IV":[7563654,"Cid","Ma’s Favorite Things III","Cid at friendship 30"],"Ma’s Favorite Things III":[7563653,"Cid","Ma’s Favorite Things II","Cid at friendship 30"],"Ma’s Favorite Things II":[7563651,"Cid","Ma’s Favorite Things I","Cid at friendship 30"],"Ma’s Favorite Things I":[7563650,"Cid","","Cid at friendship 30"]};
const QUEST_IDS = "1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 a 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 9 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 2 5 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 2 6av 47 j 8ba ae1 24 1v m 44 79s j d id 7 1 1p7 a 7 4 7 3zj 1o6j 4p cog 11 9ky 11 6g 37 ed 1 11 1 1 34 7 1 1 3j 1 1 1 ov 17 d j 2m d 14z7 s 4s av av4 g 1 m 92j 7 7 4 4 d a a g 4 7 7 4t0r d m 8v 4 1 11 17 p 8n4 3a 5s h4 9s 1v 10a 6b7 b1 21 24 1na ey j 7ny s 1a 9d1 2a 3xzm y 8rm m ec7 6s m 41 2p s 1j 1uoa 17g g p y 72d 1g d y xsw 3p 2d 2j 27h1 1 1 1m 17 4 1 2jo7 17 g 7 4 7 1 4 7 1 1 7 4 7 m8j pym 2m 1 1 27 7d g m 5j 1 p m 2ebg p g d 4 4 g14 4 1 1 14 7 g a7 3s v7 fpp 21 1ba 4 s ea g 4 a p 81v 17 a6d 4 1 14 7 a a 7 4 4 v a m j ls a d 1 77y ym ntd i5d 5qp 991 p 4m 39ty 814 1y 11 3hj 5j7 m 4 8ea 1g j m 9sa 5ny 17 a p 9jm 17eg 8mj 6h1 1la g5g 3cfa 1v 1s v a a 14 3p p 34 1g 11 3d 6v 3j 14 3g 1m 3j m r6v 5z1 1m s y 1m 1d 67 21 y 3p 1d 4 1zpd cv qks 1041 8id 9iz ws a 7 t0m 2p tpd 4 4 oms 6d 1p ce1 g21 6v 71 9p7 7 7 7 1 4 4 4 4 ros 10st 2a 84z r5j 2p 21 17 47 il7 1p 1s 1n2a j im1 1v 11a1 7 j 11 s y g 1a 10a7 2s 1m 24 ze7 p v 2s m 7 121 as 2d 9av 1bng y 11 a 1p d 81a l27 hxv 1a 11 11 p a jna acm 1j zv g 6fg 2ud 2j 1lhg y 9c1 2p 24 iw1 y 11sp 9p7 j7 kiv srd frg 1v 1 1 7 4p 4 1 1 1 dv 24 2p 4g 47 2p 1p 7y l1 3g j gk a g 1l96 4p 1u7 7pg 147 1lsg ip 27 v4 1 1 1 1 1 1 1 1 1 1 1 12j p 17 a m s 6yv 1 4 a 1 1 1 1tp 1 1 1 1 1 1 1 1 1 1y 1cv4 3j i94 2a 8a 3atj 2d 9fy tm 21 98s 2p s 14 1m 1a y 24 2m b24 17 14 5a 14 3m 1umm 4d 11 11 ws 18g 79y dg 14js 8m 1j kd 37 77j cg 1fg s av 17s 6sy 3214 81m bba 14 9cp 1 1 7 7 1 p 1 4 1 1 4 1 1 1a 1 1 4 2y9d 2v 1j 31 34 iu7 9ma 14 4 1 1 1 1 4 4 1 1ec1 s 3v 2d3o 6d kcv 4 4 v m a m d 11 x7 hhm ed 1v 2s 2a l1b 4 5pxr m 1a 1dbm 1 2q 1 1 1 1 1 1 sua 1 1 1 1 1 1 1 1 1 3gip 1 3zfp 1 301a 1 1 1 1 1 13g4 1 1 1 1 1 1 1 1 1 2zdv 1 1 1 1 1 1 1 1 1 1 1 1 17 1 kns 1 3pjg a04 1 1 w1 1 1 1 1zpd 1 1 1 1 1 1 13os 1 1 1 1 1 1ly 1 1 1wgp 1 h7 1 1 1 1 2e7 6hzp 1 1 1 1 1 1 15b1 tpg 1 2fo4 1 1 1 1 1 1 1 1 1ilg 1 1 1 1 dlj a7v 1 1kym 1 1 241 1 19aj 1 1 1 d 1 2nls 1 197v 1 1 1 1 1 1 1 1 1 1 1 3vra 1 1 xod v 4 p d d 4 xrm 1 1 1 2nsn 1 1 1 1 1 1 21 1 3d3s 1 1 1 1 232h 1 1 1 1 1 8r 1 4 4 cg a9s as 1 14 1 1 g 1 1 11 1 1 1 12d fa 1 1 1hg 1 1 1 qf 1 1 1 1 1 1 8fs 1 1 2m 4 2o5 5d 1 9a ea 1v 1 zd d 4ka 7 1 1 1 1 51 3qg 1 fa v1 f4 1 1 1 1 1 1 1 2y 1 1 1 1 1 1 1 1 1 1 1 1 1 cp 1 1 1 1 1 1 1 1 1 1 1 1 g 1 1 1 1 1 1 1 v4 1 1y 1a 1 74 5j 7 g 1 ap 1 5v 2o 1 1i g 1 by 1 1 4 1 1 1 1 1 1s 1 bp 3 1 1 1 7 1 1 2p 3g 1 1 9s 1 1 1 1 7 1 1 1 7 j7 1 cs 4 1 1 1 1 nd 19d 4 6s 1 17 4m 1 1 1 37 rg 1 c1 7 94 1y d 1 1 1 1 3a 1 1 1 1 1 31 5p 7j s 1 1 1 1 1 2m 1 1n 1 1 1 1 1m 1 1 18 3 1p 1 1 1 1 1 1 1 1 1 1 1 1 s 1 1 1 1 1 1 1 1 1 5v 1 1 5d 7 ad 1g 1 184 8p 7v my g 1 1 1 7 4 9p 1 1 1 h4 1 1 1 1 d 21 3p 4 1 1 1 1 8v 1p 4 1 1 1 1 d 1s 1 8d v 1 74 1 ba 7 7 1mg 1 154 1 1 1 1g a dp 1 1 s tp 1 14 7 1 1 1 1 1 1 1 1 1 1 1 34 4 pv 1 1 1 7m 1 kv 7 1 o1 d 6p 1 1 1 1 1 2p 81 1 4 2 27 d 1 4 1 1 4 1 1 124 1 18s lb a 1 hp 1 1 1 1 1 1y 1 1 1 7p 4 1 149 1 1 4 1 4 1 1 6g 1 1 1 1 1 1 ps 8a 1 3m 1 15d g7 y 1 1 a7 sd 1 7 pj 1 1 1 1 1 1 1 1 tv 1 1 1 1 1 1 1 1 1 2w 1 1 2v 4 1 1 1 1 4p 1 1 bd 1 4p 1 1 1 1 1 1 1 1 1 1 1 1 1 1 ap 1s 1 1 1 1 4 a 1 yj 2y 4 1 d 1 1 e 4g 1 7y 1 ig 1 g 1m 1y 1 1 4 7d 4 s v 1 ok 1 1 1 g 4 1 1 p 1 a s 7 m 1 1 1s 2 4l 6z s 1 1 1 2 7 1 4a 1 1 1 1 1 47 1p 4 7 1 1 g 4 n 1 1 1 1 1 1 1 1 1 1 1 1 1 e 1 1 5 1 4 3j j 1 1 j 1 4 s 1 1 1 1a 1 1 2p 1 1 24 1 g 1 7 1d 1 1 p 47 av a 94 4 2p 1 1 1 1j 1 1 4 5 1 1 ds a 1 8j j 1 7 1 1 1 1 34 7 g 1c 1 1 1 1s 1 1 1 g 37 v 1 5s s 1 7 7 1 2o 1 1 1 1 1 1 14 14 1 1 3r 1 11 35 1 1 1 1 1 1 1 1 1 g 1 1 1 1 1 1 1 5x 2v 42 7 d 1 d 1 d 1 2k 1 1 1 m 1 1 1 24 1 1 1 d 1 1 1 m 1 1 1 2g 1 7 1 1 1 1 7 1 1 a 1 1 1 1 1 p 1e 1 1 g 1 1 1 7 g d 1 1 p 1 2 1 1 1g 1 1a 1 g 1 1 1 3e 1 a 1 1 1v h 2 1 1 a w 1 1 1 1 2j 1 1 1 3 1 1 7 1 2m 47 1 1 1 4 1 p 7q 1 1 1 aa 1 1 1 4 1 1 v 7 4p v 1 1 1 1 1 1 1 1 7 1 1 a a 1 1s 1 2x92 1 18u 1 1 1 1 e07 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 3v11 1 1 1 2ob4 24i1 26l8 1 fc7 58dk 1974 1 1 1lt9 1 1 1 1 1 1 1 1 1 1 1 192a 1 1 tw1 1 1 1 1 21hg 1 1 1 1 1 1 1 1 1 1ka 1 54gt 1 1 1 1 1 1 1 1 1 1 qmg heg 1 1 1 1 1 1 1 1 1 1 3h7g 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1c5m 2khv 1 52gd 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1o4tg g j33s sp7 m 4 j 7 7 7 j4 47fe w2d 21 d j 18m 1lfqt bj s gma 37 31 11 h5a 2s gdd 1g 2p 4 guj 1j d a 7 fnd 3y 7 1a 7 yy 206cn e8ad fkwv fjun 7k4k 20 6t7l 6x ju6 3q 23z8 bt5 aj 6qbe 127u 3l7v 2ijf 9enh dfz3 7r tcbu y g p 1mv9 a 1ke3p 4z 1m m 29 18 de d7cq";
const PASSWORDS = ["halo","yddub","firestream","10000","20000","magicandwires","titan conquest","password","patrick star","halosphere2","nin","farm rpg","farming","fishing","crafting","exploring","treasure","bones","words or phrases","thirsty","chicken","cow","glass","bank","runestone","snow white","gold","silver","drum","bass","help me","open sesame","money","fireworks","boom","deer","squirrel","witch","lucky","catch","horse","halloween","broken machine","bow","lime","defense","bluebird","carpe diem","halocharts","broke","ff6","i like cheese","minecraft","hot","eieio","hang in there","red rising","blind","snake in my boot","a penny for your thoughts","golden","nemo","steak","wine","buddy","fish","farm","bait","secret","breakfast","apples","this is a test","punch tree","carpe dime","gross","a bird in the hand is worth two in the bush","emma spool","all that glitters is not gold","massive attack","radiohead","tool","smashing pumpkins","50000","a perfect circle","lord huron","telescope","watchmen","butter","mass hysteria","surprised","0x5432671","0x8173074","pumpkin","candle","all star","rose","thoma","afraid of hard work","joke","haunted house","lorn has holger","rosalie has george","beatrix has thomas","george has lorn","jill has beatrix","holger has captain thomas","cecil has roomba","roomba has geist","geist has vincent","ric ryph has cecil","neztilb","frank got charles horsington iii","buddy likes borgen","charles horsington iii neigh frank","thomas caught jill","borgen dislikes ric ryph","star meerif <3 rosalie","vincent is warming up to buddy","captain thomas is looking to help star meerif","green initiative","green fix","gunter","huggable","55555","star wars","baby yoda","yoda","bantha","this is the way","r2d2","millennium falcon","vader","chewy","anakin","palpatine","kylo ren","lightsaber","theres always a bigger fish","its a trap","jar jar","c-3po","death star","lando","hoth","mara jade","greedo","ob1","i love you","i know","carbonite","never tell me the odds","jabba","thermal detonator","let the wookie win","yub nub","the schwartz","grand admiral thrawn","millions","signers","175000","find buddy","rosalie rosalie rosalie","thomas is scared of worms","doot","dread","dread dreads","dread dreads lemons","buddys shoe","elsa","anna","olaf","sven","kristoff","never","gonna","give","you","up","mellon","spring has sprung","seasonal allergies","alliteration","que sera","spring 2 it","gracias","red diamond run","496","spider-punk","ghost-spider","chai tea","miles","2099","talent pipes","summer solstice","cabbages","cowabunga dude","ranch","ba sing se","jet","gandalf","thunderhead","volunteer","too hot to hoot","mayonaise","pollen","spontaneous","wild moves","giraffe","celebrate","vinny","wakey wakey","interuniversal","joja","ilistenedtothepodcast","owl guard","cie","eci","ice","jolliness","gobble gobble","quicksand","lady liberty","naive","cornmeal","gullible","thomashateseggsalot","stitchpunk","gains","pirates of dark water","remember","and my axe","mystery triangle","vlad","transylvania","togepi","starmeerifwisheseverydaywashalloween","sheblindedmewithscience","send this to someone you care about","rubberchickenwithapulleyinthemiddle","moonsandfoxes","meowmeow","maple syrup","its a secret to everybody","hobbit","great logs","general woundwort","eucalyptus","ethereal discharge","elffar","chris p","astermeretaw","ask in 3 days","4,8,15,16,23,42","disconnected","welcome to the library","hop hop hop","double double","makehimcoal","bolognanoodles","helpchatbestcats","lagoon","ilovethepodcastitismyfavoritethingtolistento","donatello","rem","spookyscaryskeletonssendshiversdownstarsspine"];
const ITEM_FROM = {"381":{"pw":[["find buddy",1,""],["surprised",1,""]]},"417":{"pw":[["captain thomas is looking to help star meerif",3,""]]},"419":{"pw":[["vincent is warming up to buddy",1,""]]},"541":{"pw":[["huggable",1,""]]},"551":{"pw":[["55555",1,""]]},"623":{"pw":[["mystery triangle",10,""]],"adv":[[6,4,50]]},"668":{"adv":[[2,4,1]]},"669":{"pw":[["buddys shoe",1,""]]},"704":{"pw":[["mellon",1,""]]},"797":{"adv":[[1,8,1]]},"814":{"quiz":[["Back-to-School Movies",100,1],["Are You Smarter Than Star Meerif?",100,1],["General Studies Trivia",100,1]],"adv":[[6,2,1],[6,4,1],[6,5,1]]},"815":{"pw":[["cowabunga dude",1,""]]},"818":{"adv":[[6,5,1]]},"840":{"quiz":[["T'rah Notary Public Exam",100,1]]},"869":{"pw":[["pirates of dark water",1,""]]},"873":{"pw":[["thomashateseggsalot",2,""]]},"889":{"pw":[["owl guard",1,""]]},"891":{"pw":[["wakey wakey",2,""]]},"979":{"quiz":[["Piece It Together",100,1]]},"1014":{"adv":[[7,0,1]]},"1015":{"adv":[[7,2,1]]},"1046":{"pw":[["ethereal discharge",10,""]]},"1099":{"adv":[[9,0,5]]},"1108":{"adv":[[7,1,1]]},"1121":{"pw":[["transylvania",1,""]]},"1144":{"pw":[["starmeerifwisheseverydaywashalloween",2,""]]},"1178":{"pw":[["4,8,15,16,23,42",1,""]]},"1253":{"quiz":[["Zelda: Quiz of Power",100,1]]},"1266":{"quiz":[["You're Finally Awake!",100,1]]},"1313":{"quiz":[["Reel Frights",80,10]]},"1315":{"quiz":[["Corny",100,1]]},"1316":{"adv":[[9,2,1]]},"1447":{"pw":[["ilovethepodcastitismyfavoritethingtolistento",1,""]]},"1489":{"pw":[["hop hop hop",1,""]]},"1614":{"pw":[["knowledge is power",0,"Library Card"]]},"1631":{"pw":[["spookyscaryskeletonssendshiversdownstarsspine",1,""]]},"1638":{"quiz":[["Ocarina of Time",100,2]]}};
const LIBRARY = {"33":"onion","38":"nails","65":"Corn","84":"Orange Juice","86":"Lemonade","112":"Grape Juice","120":"grapes","121":"Wine","123":"Ancient Coin","130":"Iron Cup","137":"Steak","185":"Iced Tea","241":"Shark Tooth","242":"Bacon","250":"Honey","253":"Piece of Heart","263":"Unpolished Jade","264":"Jade","281":"Gold Leaf","315":"Compass","317":"Garnet","354":"Wax Candle","355":"Jack-O-Lantern","362":"Spider","379":"Apple Cider","386":"Trident of Poseidon","391":"Cooked Turkey","400":"Cid's Stone Ale","448":"Rudolph","479":"Frog","498":"Mealworms","500":"Large Net","508":"Arnold Palmer","565":"Hot Potato","569":"Anglerfish","581":"Cutlass","586":"peach","587":"Peach Juice","661":"Breakfast Boost","729":"Spring Seeds","739":"Buddy Doll","752":"Time Egg","756":"Crunchy Omelette","783":"Honeycomb","786":"Scythe Of Dewstar","810":"Protein Bar","819":"Event Key","827":"Raffle Ticket","830":"Apple Pie","862":"Spooky Pie","883":"Cranberry Juice","1081":"Supply Voucher","1092":"Prune Juice","1123":"Pumpkin Juice","1437":"Veggie Juice","1503":"Fish Flakes","1614":"Library Card","1624":"pear"};
const PLACES = {"explore":{"Black Rock Canyon":6,"Cane Pole Ridge":4,"Ember Lagoon":9,"Forest":7,"Gary's Crushroom":20,"Haunted House":14,"Highland Hills":3,"Jundland Desert":13,"Misty Forest":5,"Mount Banon":8,"Santa's Workshop":11,"Sinking Swamp":22,"Small Cave":1,"Small Spring":2,"Whispering Creek":10},"fish":{"Apple Bobbing":13,"Crystal River":6,"Emerald Beach":7,"Farm Pond":2,"Forest Pond":3,"Glacier Lake":12,"Lake Minerva":9,"Lake Tempest":4,"Large Island":10,"Pirate's Cove":11,"Sinking Swamp":14,"Small Island":5,"Small Pond":1,"Vast Ocean":8},"mine":{"Ember Caverns":4,"Fenrir's Den":5,"Highland Hollow":2,"Mossrock Mine":6,"Santa's Coal Mine":7,"Sol Grotto":3,"Spring Cave":1}};
const BUDDY_PAGES = {"place":{"explore":{"Black Rock Canyon":"black-rock-canyon","Cane Pole Ridge":"cane-pole-ridge","Ember Lagoon":"ember-lagoon","Forest":"forest","Gary's Crushroom":"gary-s-crushroom","Haunted House":"haunted-house","Highland Hills":"highland-hills","Jundland Desert":"jundland-desert","Misty Forest":"misty-forest","Mount Banon":"mount-banon","Santa's Workshop":"santa-s-workshop","Sinking Swamp":"sinking-swamp-exploring","Small Cave":"small-cave","Small Spring":"small-spring","Whispering Creek":"whispering-creek"},"fish":{"Apple Bobbing":"apple-bobbing","Crystal River":"crystal-river","Emerald Beach":"emerald-beach","Farm Pond":"farm-pond","Forest Pond":"forest-pond","Glacier Lake":"glacier-lake","Lake Minerva":"lake-minerva","Lake Tempest":"lake-tempest","Large Island":"large-island","Pirate's Cove":"pirate-s-cove","Sinking Swamp":"sinking-swamp","Small Island":"small-island","Small Pond":"small-pond","Vast Ocean":"vast-ocean"},"mine":{"Ember Caverns":"ember-caverns","Fenrir's Den":"fenrir-s-den","Highland Hollow":"highland-hollow","Mossrock Mine":"mossrock-mine","Santa's Coal Mine":"santa-s-coal-mine","Sol Grotto":"sol-grotto","Spring Cave":"spring-cave"}},"pet":{"Armadillo":"armadillo","Baboon":"baboon","Bear":"bear","Bird":"bird","Blue Dragon":"blue-dragon","Capybara":"capybara","Cat":"cat","Critter":"critter","Dog":"dog","Fox":"fox","Frog":"frog","Green Dragon":"green-dragon","Hedgehog":"hedgehog","Hummingbird":"hummingbird","Lemur":"lemur","Miner":"miner","Owl":"owl","Penguin":"penguin","Pet Rock":"pet-rock","Polar Bear":"polar-bear","Red Dragon":"red-dragon","Seal":"seal","Shark":"shark","Snake":"snake","Spider":"spider","Squirrel":"squirrel","Strange Onion":"strange-onion","Swine":"swine","Wolf":"wolf"},"townsfolk":{"Baba Gec":"baba-gec","Beatrix":"beatrix","Borgen":"borgen","Buddy":"buddy","Bumble":"bumble","Captain Logan":"captain-logan","Captain Thomas":"captain-thomas","Cecil":"cecil","Charles Horsington III":"charles-horsington-iii","Cid":"cid","FR4NK":"fr4nk","frank":"frank","Gary Bearson V":"gary-bearson-v","Geist":"geist","George":"george","Ghorgen":"ghorgen","Goostav":"goostav","Holger":"holger","Jill":"jill","Leafy McLucky":"leafy-mclucky","Lorn":"lorn","Mariya":"mariya","Mummy":"mummy","Ragvin":"ragvin","Ric Ryph":"ric-ryph","ROOMBA":"roomba","Rosalie":"rosalie","Santa":"santa","Star Meerif":"star-meerif","Thomas":"thomas","Vincent":"vincent"},"quest":{}};
const LIBRARY_PAGES = {"Apple Bobbing":"Apple Bobbing","Armadillo":"Armadillo","Baboon":"Baboon","Bear":"Bear","Bird":"Bird","Blue Dragon":"Blue Dragon","Buddy":"Buddy","Capybara":"Capybara","Cat":"Cat","Charles Horsington III":"Charles Horsington III","Critter":"Critter","Dog":"Dog","Farm Pond":"Farm Pond","Forest":"Forest","Fox":"Fox","Frog":"Frog","Green Dragon":"Green Dragon","Hedgehog":"Hedgehog","Hummingbird":"Hummingbird","Lemur":"Lemur","Miner":"Miner","Owl":"Owl","Penguin":"Penguin","Pet Rock":"Pet Rock","Polar Bear":"Polar Bear","Red Dragon":"Red Dragon","Ric Ryph":"Ric Ryph","Seal":"Seal","Shark":"Shark","Small Cave":"Small Cave","Snake":"Snake","Spider":"Spider","Squirrel":"Squirrel","Strange Onion":"Strange Onion","Swine":"Swine","Wolf":"Wolf","frank":"frank"};
const UNLOCKS = {"Apple Bobbing":["Fishing level 20","Apple Bobbing"],"Art Gallery":["Farming level 35","Unlocks"],"Black Rock Canyon":["Exploring level 40","Unlocks"],"Cane Pole Ridge":["Exploring level 20","Unlocks"],"Community Center":["Farming level 10","Unlocks"],"Crystal River":["Fishing level 30","Unlocks"],"Daily Chores":["Farming level 20","Unlocks"],"Ember Caverns":["Mining level 30; needs a Sturdy Pickaxe","Mining"],"Ember Lagoon":["Exploring level 60; Requires Runestones 1-10 to get Inferno Sphere, complete the \"A Way Forward\" questline","Unlocks"],"Emerald Beach":["Fishing level 40","Unlocks"],"Farm Pond":["Fishing level 5; Purchase at \"My Farm\"","Unlocks"],"Fenrir's Den":["Mining level 40; needs a Steel Pickaxe","Mining"],"Forest":["Exploring level 20; 150,000 silver","Unlocks"],"Forest Pond":["Fishing level 5","Unlocks"],"Gary's Crushroom":["Exploring level 90 and Gary level 80","Rare Items and Locked Locations"],"Glacier Lake":["Fishing level 90; Requires Water Orb, complete \"A Wall in the Way\" and \"The Fall of Water\" questlines","Unlocks"],"Highland Hills":["Exploring level 10","Unlocks"],"Highland Hollow":["Mining level 10; needs a Bone Pickaxe","Mining"],"House of Cards":["acquiring Rune Dice from the \"Secretly A Society Summons You\" questline that is unlocked once you get Buddy Friendship to level 50","Unlocks"],"Jundland Desert":["Exploring level 80","Rare Items and Locked Locations"],"Kitchen":["Farming level 75; Also needs 75 crafting and 500 million silver","Unlocks"],"Lake Minerva":["Fishing level 60; Requires Runestones 11-20 to get Lava Sphere, complete the \"Strange Stones\" questline","Unlocks"],"Lake Tempest":["Fishing level 10","Unlocks"],"Large Island":["Fishing level 70; Requires Tribal Mask, complete the \"Islands are Hard to Catch\" questline","Unlocks"],"Mailbox Passwords":["Farming level 20","Unlocks"],"Misty Forest":["Exploring level 30","Unlocks"],"Mossrock Mine":["Mining level 50; needs a Heavy Pickaxe","Mining"],"Mount Banon":["Exploring level 50","Unlocks"],"Pirate's Cove":["Fishing level 80; Requires Mapping Compass, complete \"Intruders Beware\" questline","Unlocks"],"Redbrook Adventures":["Farming level 20","Unlocks"],"Roombas Nest":["Farming level 90; Roomba friendship level 40 and \"Chickens Come Home To Roost\" questline","Unlocks"],"Santa's Coal Mine":["Mining level 15; needs a Candy Cane Pickaxe","Mining Floor Rewards"],"Sawmill":["1,000,000 silver. Forest must be already purchased","Unlocks"],"Schoolhouse":["finishing the \"Schoolhouse Rocks\" questline and obtaining the Schoolbook. You need Farming Level 25, Fishing Level 25, Crafting Level 15 and Exploring Level 25 to finish the quest","Unlocks"],"Sinking Swamp":["Swamp Puzzle","Puzzle Pieces"],"Small Cave":["Exploring level 1","Unlocks"],"Small Island":["Fishing level 20","Unlocks"],"Small Pond":["Fishing level 1","Unlocks"],"Small Spring":["Exploring level 5","Unlocks"],"Sol Grotto":["Mining level 20; needs a Crystal Pickaxe","Mining"],"Spring Cave":["Mining level 1; needs a Pickaxe","Mining"],"Sugar Cane Mill":["Farming level 85","Unlocks"],"Temple Of Reward":["Farming level 40","Unlocks"],"The Vault":["Farming level 30","Unlocks"],"Vast Ocean":["Fishing level 50","Unlocks"],"Wheel of Borgen":["Farming level 50","Unlocks"],"Whispering Creek":["Exploring level 70; Requires Compass, complete the \"Parts Unknown\" questline","Unlocks"]};
const UNLOCK_ITEMS = {"169":["Ember Lagoon"],"220":["Lake Minerva"],"313":["Large Island"],"315":["Whispering Creek"],"476":["Pirate's Cove"],"617":["Schoolhouse"],"686":["Santa's Workshop"],"701":["Glacier Lake"],"777":["House of Cards"],"820":["Spring Cave"],"872":["Haunted House"],"879":["Highland Hollow"],"921":["Sol Grotto"],"922":["Ember Caverns"],"1111":["Fenrir's Den"],"1179":["Gary's Crushroom"],"1352":["Sinking Swamp"],"1537":["Mossrock Mine"],"1659":["Santa's Coal Mine"]};
const UNLOCK_QUESTS = {"A Wall In The Way I":["A Wall In The Way","Glacier Lake"],"A Wall In The Way II":["A Wall In The Way","Glacier Lake"],"A Wall In The Way III":["A Wall In The Way","Glacier Lake"],"A Wall In The Way IV":["A Wall In The Way","Glacier Lake"],"A Wall In The Way IX":["A Wall In The Way","Glacier Lake"],"A Wall In The Way V":["A Wall In The Way","Glacier Lake"],"A Wall In The Way VI":["A Wall In The Way","Glacier Lake"],"A Wall In The Way VII":["A Wall In The Way","Glacier Lake"],"A Wall In The Way VIII":["A Wall In The Way","Glacier Lake"],"A Wall In The Way X":["A Wall In The Way","Glacier Lake"],"A Wall In The Way XI":["A Wall In The Way","Glacier Lake"],"A Wall In The Way XII":["A Wall In The Way","Glacier Lake"],"A Wall In The Way XIII":["A Wall In The Way","Glacier Lake"],"A Wall In The Way XIV":["A Wall In The Way","Glacier Lake"],"A Wall In The Way XV":["A Wall In The Way","Glacier Lake"],"A Way Forward I":["A Way Forward","Ember Lagoon"],"A Way Forward II":["A Way Forward","Ember Lagoon"],"A Way Forward III":["A Way Forward","Ember Lagoon"],"A Way Forward IV":["A Way Forward","Ember Lagoon"],"A Way Forward IX":["A Way Forward","Ember Lagoon"],"A Way Forward V":["A Way Forward","Ember Lagoon"],"A Way Forward VI":["A Way Forward","Ember Lagoon"],"A Way Forward VII":["A Way Forward","Ember Lagoon"],"A Way Forward VIII":["A Way Forward","Ember Lagoon"],"A Way Forward X":["A Way Forward","Ember Lagoon"],"A Way Forward XI":["A Way Forward","Ember Lagoon"],"Chickens Come Home To Roost I":["Chickens Come Home To Roost","Roombas Nest"],"Chickens Come Home To Roost II":["Chickens Come Home To Roost","Roombas Nest"],"Chickens Come Home To Roost III":["Chickens Come Home To Roost","Roombas Nest"],"Chickens Come Home To Roost IV":["Chickens Come Home To Roost","Roombas Nest"],"Chickens Come Home To Roost V":["Chickens Come Home To Roost","Roombas Nest"],"Intruders Beware I":["Intruders Beware","Pirate's Cove"],"Intruders Beware II":["Intruders Beware","Pirate's Cove"],"Intruders Beware III":["Intruders Beware","Pirate's Cove"],"Intruders Beware IV":["Intruders Beware","Pirate's Cove"],"Intruders Beware IX":["Intruders Beware","Pirate's Cove"],"Intruders Beware V":["Intruders Beware","Pirate's Cove"],"Intruders Beware VI":["Intruders Beware","Pirate's Cove"],"Intruders Beware VII":["Intruders Beware","Pirate's Cove"],"Intruders Beware VIII":["Intruders Beware","Pirate's Cove"],"Intruders Beware X":["Intruders Beware","Pirate's Cove"],"Intruders Beware XI":["Intruders Beware","Pirate's Cove"],"Islands Are Hard To Catch I":["Islands Are Hard To Catch","Large Island"],"Islands Are Hard To Catch II":["Islands Are Hard To Catch","Large Island"],"Islands Are Hard To Catch III":["Islands Are Hard To Catch","Large Island"],"Islands Are Hard To Catch IV":["Islands Are Hard To Catch","Large Island"],"Islands Are Hard To Catch IX":["Islands Are Hard To Catch","Large Island"],"Islands Are Hard To Catch V":["Islands Are Hard To Catch","Large Island"],"Islands Are Hard To Catch VI":["Islands Are Hard To Catch","Large Island"],"Islands Are Hard To Catch VII":["Islands Are Hard To Catch","Large Island"],"Islands Are Hard To Catch VIII":["Islands Are Hard To Catch","Large Island"],"Islands Are Hard To Catch X":["Islands Are Hard To Catch","Large Island"],"Islands Are Hard To Catch XI":["Islands Are Hard To Catch","Large Island"],"Parts Unknown I":["Parts Unknown","Whispering Creek"],"Parts Unknown II":["Parts Unknown","Whispering Creek"],"Parts Unknown III":["Parts Unknown","Whispering Creek"],"Parts Unknown IV":["Parts Unknown","Whispering Creek"],"Parts Unknown IX":["Parts Unknown","Whispering Creek"],"Parts Unknown V":["Parts Unknown","Whispering Creek"],"Parts Unknown VI":["Parts Unknown","Whispering Creek"],"Parts Unknown VII":["Parts Unknown","Whispering Creek"],"Parts Unknown VIII":["Parts Unknown","Whispering Creek"],"Parts Unknown X":["Parts Unknown","Whispering Creek"],"Parts Unknown XI":["Parts Unknown","Whispering Creek"],"Parts Unknown XII":["Parts Unknown","Whispering Creek"],"Parts Unknown XIII":["Parts Unknown","Whispering Creek"],"Parts Unknown XIV":["Parts Unknown","Whispering Creek"],"Parts Unknown XIX":["Parts Unknown","Whispering Creek"],"Parts Unknown XV":["Parts Unknown","Whispering Creek"],"Parts Unknown XVI":["Parts Unknown","Whispering Creek"],"Parts Unknown XVII":["Parts Unknown","Whispering Creek"],"Parts Unknown XVIII":["Parts Unknown","Whispering Creek"],"Parts Unknown XX":["Parts Unknown","Whispering Creek"],"Parts Unknown XXI":["Parts Unknown","Whispering Creek"],"Parts Unknown XXII":["Parts Unknown","Whispering Creek"],"Parts Unknown XXIII":["Parts Unknown","Whispering Creek"],"Parts Unknown XXIV":["Parts Unknown","Whispering Creek"],"Strange Stones I":["Strange Stones","Lake Minerva"],"Strange Stones II":["Strange Stones","Lake Minerva"],"Strange Stones III":["Strange Stones","Lake Minerva"],"Strange Stones IV":["Strange Stones","Lake Minerva"],"Strange Stones IX":["Strange Stones","Lake Minerva"],"Strange Stones V":["Strange Stones","Lake Minerva"],"Strange Stones VI":["Strange Stones","Lake Minerva"],"Strange Stones VII":["Strange Stones","Lake Minerva"],"Strange Stones VIII":["Strange Stones","Lake Minerva"],"Strange Stones X":["Strange Stones","Lake Minerva"],"The Fall of Water I":["The Fall of Water","Glacier Lake"],"The Fall of Water II":["The Fall of Water","Glacier Lake"],"The Fall of Water III":["The Fall of Water","Glacier Lake"],"The Fall of Water IV":["The Fall of Water","Glacier Lake"],"The Fall of Water V":["The Fall of Water","Glacier Lake"],"The Fall of Water VI":["The Fall of Water","Glacier Lake"]};
const FACTS = {"gift.loves":150,"gift.likes":25,"gift.hates":-50,"gift.other":1,"gift.totd":2,"gift.primer":10,"gift.omg1":5,"gift.omg2":10,"gift.omgx":[7,10],"gift.moon":10,"mastery.stew":10,"ap.items":200,"ap.squeezer":500,"net.fish":250,"net.reinforced":400,"net.trawl":100,"farm.quicker":[5,10,15,20],"farm.irrigation":[10,20],"farm.corn":[10,10],"farm.doubleprizes":[15,25],"farm.enriched":10,"farm.breakfast":5,"farm.cookies":3,"temple.chain":100000,"temple.badge":20,"farm.breakfast.upto":1};
const MASTERY_LEVELS = [[10,"No Tier"],[100,"Tier I"],[1000,"Tier II"],[10000,"Tier III"],[100000,"Tier IV"],[1000000,"Tier V"]];
const MINES = {"Spring Cave":{"pick":820,"lantern":368,"charm":1523},"Highland Hollow":{"pick":879,"lantern":368,"charm":1524},"Sol Grotto":{"pick":921,"lantern":368,"charm":1525},"Ember Caverns":{"pick":922,"lantern":837,"charm":1526},"Fenrir's Den":{"pick":1111,"lantern":837,"charm":1527},"Mossrock Mine":{"pick":1537,"lantern":1424,"charm":1528},"Santa's Coal Mine":{"charm":1660,"pick":1659}};
const REWARD_FLOORS = {"Spring Cave":[10,25,50,100,150,200,250,300,400,500,600,700,800,900,1000,1250,1500,1750,2000],"Highland Hollow":[10,25,50,100,150,200,250,300,400,500,600,700,800,900,1000,1250,1500,1750,2000],"Sol Grotto":[10,25,50,100,150,200,250,300,400,500,600,700,800,900,1000,1250,1500,1750,2000],"Ember Caverns":[10,25,50,100,150,200,250,300,400,500,600,700,800,900,1000,1250,1500,1750,2000],"Fenrir's Den":[10,25,50,100,150,200,250,300,400,500,600,700,800,900,1000,1250,1500,1750,2000],"Mossrock Mine":[10,25,50,100,150,200,250,300,400,500,600,700,800,900,1000,1250,1500,1750,2000],"Santa's Coal Mine":[10,25,50,100,150,200,250,300,400,500,600,700,750,800,900,1000]};
const MINING_TOOLS = {"106":"If you have some explosives, you can use them once per grid attempt to completely uncover a random row or column.","789":"If you have some spare bombs, you can use them once per grid attempt to uncover a huge amount of scattered tiles."};
const ARTIFACTS = {"345":"Inventory boost. Gives +2500 inventory space. Strange and gem-like. Farm supply gold perk named \"Inventory Boost\"","513":"Crop growth time reduced by 10% of base time. Only effective if perks is active when you plant the crop. Doesn't matter if it's active or not during harvesting. Perk point perk named \"Enriched Soil\"","514":"Silver from sales increased by 10%. Perk point perk named \"Gift of Persuasion\"","515":"Crafting costs 10% less silver. Perk point perk named \"Steady Hands\"","516":"Pets such as Chickens/Cows/Pigs/Raptors level up faster. +500XP per pet/feed/incubate. Perk point perk named \"Animal Charmer\"","517":"Short answer, rare items drop slightly more frequently and common items drop slightly less frequently. Perk point perk named \"Eagle Eye\"","532":"Allows you to buy 400 more trees in orchard. Farm supply gold perk named \"Orchard Annex I\"","542":"Resource Saver 3; +20% chance items are duplicated when crafting. Farm supply gold perk named \"Resource Saver 3\"","543":"+100 fish from Large Nets. 500 total if you also have Reinforced Netting. Perk point perk named \"Fishing Trawl\"","544":"Townsfolk will give you 5-15 of an item each hour. The items are Orange Juice, Lemonade, Grapes, Orange, Lemon, Apple, Apple Cider, Fishing Net. These items can go past your mailbox cap, however they stop once your mailbox gets to 2,000. Perk point perk named \"Charming Personality\"","609":"Allows you to buy 1500 more trees in orchard. Farm supply gold perk named \"Orchard Annex II\"","625":"Reduces resources used when you cook a meal. Farm supply gold perk named Magic Coals.It is more like a refund of resources which happens after you click \"Cook\". Then, instead of a true reduction in cost, the game calculates the 10% and then refunds you the ingredients. Where it shows you how many you can cook is based on the base recipe cost, without the 10% reduction. That is why you sometimes can cook more meals than it shows. Based on testing, it multiplies the material cost by 0.9 and then rounds down to the nearest whole number, without going below 1.","626":"Doubles rewards from Personal Help Requests. Farm supply gold perk named \"Personal Bonus\"","627":"Doubles rewards from Wishing Well. Farm supply gold perk named \"Reflecting Pool\"","633":"If you finish the \"Starting To Actually Realise Magic Ain't Pretty\"(STARMAP) quest, you get a Meerif Crest which has a small chance of giving a Time Egg every reset. Also it gives 5% of your daily chicken feathers as Gold Feather in addition to your full Feathers count.","718":"Doubles Grape Juice use allowed daily. Farm supply gold perk named \"Grape Juice Spring\"","719":"10% of Antler Production generates at Noon daily. This is in addition to the normal amount from daily reset. Farm supply gold perk named \"Antler Snare\"","720":"10% of orchard production generates at Noon daily. This is in addition to the normal amount from daily reset. Farm supply gold perk named \"Tree Shaker\"","721":"10% more when crafting Inferno Sphere and Lava Sphere. Farm supply gold perk named \"Inferno Forge\"","722":"Wine in the Wine Cellar sell price is increased by 40% of current tower level. Farm supply gold perk named \"Inpergon's Blessing\"","768":"If you finish the \"Corn Of Interest\" questline, you get Sturdy Saw which unlocks Oak production in the Sawmill","777":"House of Cards is unlocked by acquiring Rune Dice from the \"Secretly A Society Summons You\" questline which is unlocked once you get Buddy Friendship to level 50","780":"If you finish the \"My Cabbages\" questline, you get Baba Gec's Cabbage Stew → Cabbage Stew Meals","786":"Gives you bonus crops on harvest. See Scythe Of Dewstar for more info. Perk point perk named \"Bonus Crops\"","816":"Inventory boost. Gives +2500 inventory space. Unusual and gem-like. Farm Supply gold perk named \"Inventory Boost II\"","864":"If you finish the \"Pleasantly Arbitrating Misconstrued Relational Affronts, Troubles Skirted\" (PAMRATS) quest, you get a VIP Platinum Card which gives 1 Borgen Bag 01 every Daily Reset.","1018":"The Cursed Effigy unlocks the secret a the bottom of the Temple of Reward. See Temple Secret for more details.","1037":"Obtain the Pig Collar from The Smell of a Fun Guy quest line (4x99 and Tower 1) to begin earning Truffles (White Truffle, Black Truffle) daily from your pigs when you feed them.","1182":"If you finish the \"Distant Illusions\" (DI) quest, you get the Fungus Processing and You book which changes the drops from Gary's Crushroom. See the GC section of Exploring Drops for more info.","1229":"If you finish the T150 \"Monster Hunter\" quest, you get a Cockatrice Ether Source which doubles the amount of bugs you get while exploring, including Fire Ant, Caterpillar, Spider, Horned Beetle, Shiny Beetle, Snail, Giant Centipede, Ruby Scorpion, Onyx Scorpion, Cicada.","1256":"Adds extra items to the monthly chore reward. From what we've seen so far, it adds 3000 Apple Cider to the first reward, 2000 Arnold Palmer to the second, and doubles the starter pack box from the third.","1274":"Dewstar's Journal is a reward from the \"Book of Dewstar Mastery\" questline which requires the crop certificates for Eggplant, Watermelon, Cotton, Peppers, Wheat, Broccoli, Pine Tree, Cucumber, Potato, Corn, Rice and friend level 90 with Lorn, see Temple Secret for more details. The Dewstar's Journal enables Cookies to also work on the bonus crops harvested from the Scythe of Dewstar.","1535":"If you finish the T100 “A Better Juice” quest, you’ll receive Veggie Juice Instruction Sheet which doubles the effectiveness of Veggie Juice from 10% reduction of current crop growth time to 20%.","1536":"If you finish the T275 “Daily Dairy” quest, you’ll receive Mariya's Wheelbarrow which causes your Cow Pasture to produce daily Horn. This production is 3x your total cow levels (equal to 3x your Milk production).","1559":"After reaching friendship 80 with Cecil and completing “Look, A Secret Temple” quest line, you’ll be able to complete the quest line “Market Risk Opportunities”, which rewards CDSRS. The CDSRS automatically purchases max seeds of whichever kind used for planting/crafting, as long as the required silver is available. This is toggle-able in Settings, and only works on seeds purchasable at Country Store.","1560":"You can claim one random previous Tower reward daily. Perk point perk named \"Tower Rewind\".","1613":"The Pie Inversion Experimentation quest (T100, Mining 20) rewards the Pie Machine, which unlocks the Pie Induction Entropy System at your Farmhouse. This allows you to trade in surplus Apple Pies in exchange for either 10,000 Apple Cider or 1 Cranberry Juice. Note that if you select cider, you can only withdraw 2,000 from the system each day.","1632":"The Mining Makes Meals Mmmm quest (80 Farming, 30 Cooking) unlocks the Coal Storage box in your kitchen which allows you to store some Coal to be used when cooking meals separate from your inventory. The box starts out with a small amount of storage space but can be upgraded to hold more with gold."};
const ARTIFACT_QUESTS = {"1613":"Pie Inversion Experimentation V"};
const GOALS_DATA = [{"key":"swamp","item":1352,"name":"Swamp Puzzle","opens":"the Sinking Swamp","finish":"Then craft it at the Workshop (Crafting 99).","parts":[{"id":979,"how":"Score 100% on the \"Piece It Together\" Schoolhouse quiz","where":["Schoolhouse"]},{"id":980,"how":"In Borgen's Camp a few times for 5,000 Ancient Coin","where":["Borgen's Camp"],"count":[123,5000,"Ancient Coin"]},{"id":764,"how":"Found in Borgen Mercantile for 100 Borgen Buck","where":["Borgen Mercantile"],"count":[761,100,"Borgen Buck"]},{"id":1450,"how":"One time Exchange Center trade for 10 Piece 11","where":["Exchange Center"],"count":[770,11,"Piece 11 (10 + 1 for the puzzle)"]},{"id":765,"how":"Received from the \"Corn of Interest\" questline","quest":"Corn of Interest Part 15"},{"id":770,"how":"Obtained in the House of Cards for 4 Clubs, may appear very rarely at Borgen's Camp as a limited purchase for 7,777 Ancient Coin, and for 2,095 days in Account Age Rewards","where":["House of Cards","Borgen's Camp"],"pages":["Account Age Rewards"],"count":[605,4,"Clubs"]},{"id":1449,"how":"Obtained from the Temple of Reward requiring 1,000 Piece 30","where":["Temple of Reward"],"count":[983,1001,"Piece 30 (1,000 + 1 for the puzzle)"]},{"id":771,"how":"Help request \"Spirit of the Cards IV\"","quest":"Spirit of the Cards IV"},{"id":784,"how":"Reward for completing 1,000 help requests. See Help Request Rewards","pages":["Help Request Rewards"],"total":["done",1000,"help requests"]},{"id":981,"how":"Reward for completing 1,000 personal help requests. See Personal Help Requests","pages":["Personal Help Requests"],"total":["personal",1000,"personal requests"]},{"id":763,"how":"Found in Soap Shop for 7,777 Soap","where":["Soap Shop"],"count":[614,7777,"Soap"]},{"id":982,"how":"Found at 250 games of House Of Cards rewards","where":["House of Cards"]},{"id":769,"how":"Help request \"Belt out of Shape VI,\" see also Borgen Belts","pages":["Borgen Belts"],"quest":"Belt out of Shape VI"},{"id":983,"how":"Found in Gary's Crushroom","where":["Gary's Crushroom"]},{"id":1451,"how":"Help request \"A Slime Covered Wish,\" requires Goostav level 80","quest":"A Slime Covered Wish II"}]},{"key":"effigy","item":1018,"name":"Cursed Effigy","opens":"the secret chamber at the Temple of Reward","finish":"To unlock the Cursed Effigy, you must gather the pieces of the effigy and complete the \"Look, A Secret Temple\" questline to help Lorn construct the effigy.","finishQuest":"Look, A Secret Temple","parts":[{"id":1016,"how":"Complete the \"Effigy of Friendship\" quest, which requires Buddy level 90 friendship to unlock.","quest":"Effigy of Friendship"},{"id":1014,"how":"Found inside the Temple of Fate adventure which requires Tower level 10 to unlock.","where":["Tower"],"pages":["Temple of Fate"]},{"id":1015,"how":"Found inside the Temple of Fate adventure which requires Tower level 10 to unlock.","where":["Tower"],"pages":["Temple of Fate"]},{"id":1017,"how":"Found at the end of the ARK - \"Archeology Requires Knowhow\" questline. Requires level 60 friendship with Lorn.","quest":"Archeology Requires Knowhow XVII"}]},{"key":"emberlagoon","place":"Ember Lagoon","name":"Ember Lagoon","opens":"Ember Lagoon","finish":"","parts":[{"id":169,"how":"Exploring level 60; Requires Runestones 1-10 to get Inferno Sphere, complete the \"A Way Forward\" questline","quest":"A Way Forward XI"}]},{"key":"garyscrushroom","place":"Gary's Crushroom","name":"Gary's Crushroom","opens":"Gary's Crushroom","finish":"","parts":[{"id":1179,"how":"Complete \"Fitness Friends Fit Forever\" questline (requires level 80 friendship with Gary Bearson).","quest":"Fitness Friends Fit Forever III"}]},{"key":"glacierlake","place":"Glacier Lake","name":"Glacier Lake","opens":"Glacier Lake","finish":"","parts":[{"id":701,"how":"Fishing level 90; Requires Water Orb, complete \"A Wall in the Way\" and \"The Fall of Water\" questlines","quest":"The Fall of Water VI"}]},{"key":"hauntedhouse","place":"Haunted House","name":"Haunted House","opens":"Haunted House","finish":"","parts":[{"id":872,"how":"Access to the Haunted House requires the QED Pack, which is obtained from the limited time help request 'Bust A Ghost.'","where":["Haunted House"],"quest":"Bust A Ghost"}]},{"key":"houseofcards","place":"House of Cards","name":"House of Cards","opens":"House of Cards","finish":"","parts":[{"id":777,"how":"House of Cards is unlocked by acquiring Rune Dice from the \"Secretly A Society Summons You\" questline that is unlocked once you get Buddy Friendship to level 50","where":["House of Cards"],"quest":"Secretly A Society Summons You XII"}]},{"key":"lakeminerva","place":"Lake Minerva","name":"Lake Minerva","opens":"Lake Minerva","finish":"","parts":[{"id":220,"how":"Fishing level 60; Requires Runestones 11-20 to get Lava Sphere, complete the \"Strange Stones\" questline","quest":"Strange Stones Exigent"}]},{"key":"largeisland","place":"Large Island","name":"Large Island","opens":"Large Island","finish":"","parts":[{"id":313,"how":"Fishing level 70; Requires Tribal Mask, complete the \"Islands are Hard to Catch\" questline","quest":"Islands Are Hard To Catch XI"}]},{"key":"piratescove","place":"Pirate's Cove","name":"Pirate's Cove","opens":"Pirate's Cove","finish":"","parts":[{"id":476,"how":"Fishing level 80; Requires Mapping Compass, complete \"Intruders Beware\" questline","quest":"Intruders Beware XI"}]},{"key":"santasworkshop","place":"Santa's Workshop","name":"Santa's Workshop","opens":"Santa's Workshop","finish":"","parts":[{"id":686,"how":"To enter Santa's Workshop, you will need to find the Keyglobe. Beginning December 5th, you can get this item by completing the following sequence of quests: Blizzard Warning I, Blizzard Warning II - A, Blizzard Warning III - A, Blizzard Warning IV - C, Shoveling Snow I - C, Shoveling Snow II - A, Shoveling Snow III - A, Shoveling Snow IV - A, Shoveling Snow V - A, Shoveling Snow VI, Shoveling Snow VII, Shoveling Snow VIII, Shoveling Snow IX, Shoveling Snow X","where":["Santa's Workshop"],"quest":"Shoveling Snow X"}]},{"key":"schoolhouse","place":"Schoolhouse","name":"Schoolhouse","opens":"Schoolhouse","finish":"","parts":[{"id":617,"how":"Schoolhouse is unlocked by finishing the \"Schoolhouse Rocks\" questline and obtaining the Schoolbook.","where":["Schoolhouse"]}]},{"key":"whisperingcreek","place":"Whispering Creek","name":"Whispering Creek","opens":"Whispering Creek","finish":"","parts":[{"id":315,"how":"Exploring level 70; Requires Compass, complete the \"Parts Unknown\" questline"}]}];
const RECIPE_GOALS = [{"key":"recipe634","meal":634,"name":"Mushroom Stew","opens":"Mushroom Stew","finish":"","parts":[{"id":638,"how":"From Holger, level 40.","friend":["Holger",40],"where":["Friendship Levels"]}]},{"key":"recipe635","meal":635,"name":"Onion Soup","opens":"Onion Soup","finish":"","parts":[{"id":639,"how":"From George, level 10.","friend":["George",10],"where":["Friendship Levels"]}]},{"key":"recipe641","meal":641,"name":"Bone Broth","opens":"Bone Broth","finish":"","parts":[{"id":642,"how":"From Rosalie, no level required.","friend":["Rosalie",0],"where":["Friendship Levels"]}]},{"key":"recipe643","meal":643,"name":"Cat's Meow","opens":"Cat's Meow","finish":"","parts":[{"id":648,"how":"From Thomas, level 30.","friend":["Thomas",30],"where":["Friendship Levels"]}]},{"key":"recipe644","meal":644,"name":"Quandary Chowder","opens":"Quandary Chowder","finish":"","parts":[{"id":649,"how":"From Jill, level 50.","friend":["Jill",50],"where":["Friendship Levels"]}]},{"key":"recipe645","meal":645,"name":"Sea Pincher Special","opens":"Sea Pincher Special","finish":"","parts":[{"id":650,"how":"From Vincent, level 50.","friend":["Vincent",50],"where":["Friendship Levels"]}]},{"key":"recipe646","meal":646,"name":"Shrimp-a-Plenty","opens":"Shrimp-a-Plenty","finish":"","parts":[{"id":651,"how":"From Cecil, level 60.","friend":["Cecil",60],"where":["Friendship Levels"]}]},{"key":"recipe647","meal":647,"name":"Over The Moon","opens":"Over The Moon","finish":"","parts":[{"id":652,"how":"From Roomba, level 20.","friend":["ROOMBA",20],"where":["Friendship Levels"]}]},{"key":"recipe654","meal":654,"name":"Neigh","opens":"Neigh","finish":"","parts":[{"id":655,"how":"From Charles Horsington III, level 40.","friend":["Charles Horsington III",40],"where":["Friendship Levels"]}]},{"key":"recipe661","meal":661,"name":"Breakfast Boost","opens":"Breakfast Boost","finish":"","parts":[{"id":662,"how":"From Lorn, level 40.","friend":["Lorn",40],"where":["Friendship Levels"]}]},{"key":"recipe723","meal":723,"name":"Red Berry Pie","opens":"Red Berry Pie","finish":"","parts":[{"id":724,"how":"From Rosalie, level 40.","friend":["Rosalie",40],"where":["Friendship Levels"]}]},{"key":"recipe726","meal":726,"name":"Concord Grape Pie","opens":"Concord Grape Pie","finish":"","parts":[{"id":727,"how":"From Rosalie, level 50.","friend":["Rosalie",50],"where":["Friendship Levels"]}]},{"key":"recipe755","meal":755,"name":"Hickory Omelette","opens":"Hickory Omelette","finish":"","parts":[{"id":757,"how":"From Mariya, level 40.","friend":["Mariya",40],"where":["Friendship Levels"]}]},{"key":"recipe756","meal":756,"name":"Crunchy Omelette","opens":"Crunchy Omelette","finish":"","parts":[{"id":758,"how":"From Easter event limited time quest \"Eggstremely Delicious II\", and is only cookable during April.","quest":"Eggstremely Delicious II"}]},{"key":"recipe781","meal":781,"name":"Cabbage Stew","opens":"Cabbage Stew","finish":"","parts":[{"id":780,"how":"From quest My Cabbages XX.","quest":"My Cabbages XX"}]},{"key":"recipe1157","meal":1157,"name":"Festive Eggnog","opens":"Festive Eggnog","finish":"","parts":[{"id":1165,"how":"From December holiday event limited time quest \"Don't Nog It Until You Try It\", and is only cookable during December.","quest":"Don't Nog It Until You Try It"}]},{"key":"recipe1304","meal":1304,"name":"Acorn Pie","opens":"Acorn Pie","finish":"","parts":[{"id":1306,"how":"From quest \"Sweet Tooth III\", which requires George level 72.","quest":"Sweet Tooth III"}]},{"key":"recipe1496","meal":1496,"name":"Red Velvet Cake","opens":"Red Velvet Cake","finish":"","parts":[{"id":1497,"how":"From May limited time quest \"Cake It Or Not\", and is only cookable during May.","quest":"Cake It Or Not III"}]},{"key":"recipe1612","meal":1612,"name":"Miner's Delight","opens":"Miner's Delight","finish":"","parts":[{"id":1611,"how":"From quest \"Ma's Favorite Things\", which requires Mining level 30 and Cid friendship level 30.","quest":"Ma’s Favorite Things V"}]}];
const MEAL_TEXT = {"634":[["+10% to Item Mastery count for 5 minutes. That includes tower level rewards, fish, CC, pet items, quest rewards...everything. For crafting, whenever you craft one item, there is a 10% chance you will receive +2 mastery count."],"5 min"],"635":[["+10% Exploring experience (XP) for 5 minutes."],"5 min"],"643":[["For 5 minutes, you catch an additional 2-6 fish while manually fishing. Stacks additively with double hooks and biting!","The Cat's Meow meal is not a bait but allows you to catch more fish when you do use a bait."],"5 min"],"644":[["Lemonade and AP are 10% more effective (10% more items) for 5 minutes.","The Quandary Chowder meal makes lemonade and AP 10% more effective for 5 minutes giving you a total of 550 items with the perk."],"5 min"],"645":[["All nets catch 10% more fish and other fished items for 5 minutes."],"5 min"],"646":[["10% more Silver from selling items at the Farmers Market for 5 minutes. This works with perks like Quick Sell, the item just has to be able to be sold at the Farmers Market. But things like Truffles and Wine are not affected."],"5 min"],"647":[["10% more Friendship experience (XP) for 5 minutes."],"5 min"],"654":[["Apple Cider uses 20% less stamina for 5 minutes. This stamina is saved, making Apple Cider more stamina efficient.","Neigh decreases the stamina used when exploring with cider by 20%, stacking multiplicatively with Wanderer for a maximum reduction of 46.4%."],"5 min"],"657":[["When harvesting, you will receive 3x crops or Crop Drops. Lasts for 5 minutes. See Cookies for more details."],"5 min"],"661":[["Crops with a growth time of 5 mins or less, before perks, grow instantly. These crops are Peppers, Carrot, Peas, Cucumber and Eggplant."],""],"699":[["When harvesting, you will receive 3x crops or Crop Drops. Lasts for 5 minutes. See Cookies for more details.","You can eat a cookie meal (Happy Cookies, Lovely Cookies, Spooky Cookies) to multiply your crop drops, each unique effect you have will be a +3x multiplier, up to 9x with all 3 active."],"5 min"],"716":[["When harvesting, you will receive 3x crops or Crop Drops. Lasts for 5 minutes. See Cookies for more details."],"5 min"],"755":[["In addition to the normal hourly production, Sawmill produces 20% of the wood, boards, and oak (not pine boards) of your current sawmill production, every 10 minutes (at the :10, :20, etc mark or shortly after). This effect happens before capping at your inventory size, so having production greater than your max inventory will work to get more resources, up to 5x inventory size. Effect lasts for 1 hour."],"1 hour"],"756":[["When active, collecting from Pets results in 50% more items collected. Effect lasts for 2 minutes."],"2 min"],"778":[["Exploring with Arnold Palmer will use x5 Arnold Palmer per click. This helps explore faster. Effect lasts for 2 minutes."],"2 min"],"781":[["Exploring with Apple Cider will use x5 Apple Cider per click. This does not save stamina, just helps explore faster. Effect lasts for 2 minutes."],"2 min"],"830":[["Apple Pie gives 1 extra max stamina for each tower level.","For example, eating an apple pie while at T310 gives 10,400 extra stamina each day.","• The Apple Pie increases your stamina cap limit permanently by 10 per exploring level and 1 per tower level.","By default, your Farmhouse can bank up to 500,000 stamina, and the Apple Pie Enthusiast I perk increases this to 1,000,000.","The Apple Pie Enthusiast perk is an extremely powerful perk, but only benefits you if you have eaten a lot of Apple Pies already and are getting close to the soft daily limit of 500k stamina from your Farmhouse."],""],"862":[["When harvesting, you will be guaranteed to receive special Crop Drops. Effects cannot be combined with Cookies. See Spooky Pie for more details.","Spooky Pie guarantees up to 4 crop drops.","Spooky Pie - You can receive gold crops from a Spooky Pie see Spooky Pie for more information"],""],"1107":[["The Apple Turnover allows you to accept Exchange Center offers again. So, for example, for whichever offers are visible, if you accept the trades and then eat an Apple Turnover, you can accept the trades again (assuming you have the required items to trade). It does NOT work on one-time offers. Apple Turnover are obtainable through Apple Crate 01 or through flea."],""],"1157":[["When consumed, your next chat message will be in Holiday colors!","Cookable during December, can be used anytime.","Fairly easy to get in giveaways chat."],""],"1203":[["The Lemon Seltzer meal makes your arnold palmer give 50% more items for 50 uses when exploring and stacks multiplicatively with Quandary Chowder. This also works with Lemon Cream Pie with 50 actions meaning you get this bonus on up to 250 Arnold Palmer uses for an effective increase of 125 bonus Arnold Palmer worth of items. Note: Lemon Seltzer does not have a time limit on it, it is action based (50 actions) similar to how Spooky Pie works."],"50 uses"],"1269":[["Fish and Chips gives you a 20x XP multiplier on your next 32 cooking actions. For details on how cooking XP is calculated, see Lunarific's sheet on Community Guides. To get the most out of this meal, consider that Acorn Pie is the highest XP meal, and seasoning is the highest XP cooking action for pies. Doing the following things will use one of the 32 cooking actions: stir, taste, season, as well as collecting a finished meal. It has no effect on mastery. You get several from quests and House of Cards, see https://buddy.farm/i/fish-and-chips/ ."],"32 actions"],"1304":[["Adds Hide to every exploring zone for 150 exploring actions. Cider, lemonade/AP, and manual exploring each use up one action. This effect works with other meals like Cabbage Stew and Lemon Seltzer. So I can click 150 Palmers, Cider or Manually 150 times or eat a Lemon Cream Pie or Cabbage Stew and click 150 times and get even more hide. Note that this will reduce the drop rate of other items in the zone while active, and it has no effect in the Forest where hide already drops."],"150 actions"],"1496":[["This item moderately increases rewards from the Wheel of Borgen for your next 10 spins."],"10 spins"]};
const MUSEUM = [11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,701,702,703,704,705,706,707,708,709,710,712,713,714,715,716,717,718,719,720,721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,741,742,743,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,800,801,802,803,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,837,838,839,840,841,842,843,844,845,846,848,849,850,851,852,853,854,855,856,857,858,859,861,862,863,864,865,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960,961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080,1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1193,1194,1195,1196,1197,1198,1199,1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1521,1522,1523,1524,1525,1526,1527,1528,1530,1531,1532,1533,1534,1535,1536,1537,1538,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1613];
const BUILDINGS = {"59":[["Feed Mill","feedmill.php","1 Feed each"]],"65":[["Feed Mill","feedmill.php","2 Feed each"]],"67":[["Feed Mill","feedmill.php","4 Feed each"]],"69":[["Feed Mill","feedmill.php","6 Feed each"]],"71":[["Feed Mill","feedmill.php","12 Feed each"]],"112":[["Grape Juice Vat","grapejuicevat.php","uses many at once"]],"121":[["Wine Cellar","cellar.php","stored to increase its value"]],"256":[["Feed Mill","feedmill.php","24 Feed each"]],"275":[["Pig Pen","pigpen.php","levels up pigs"]],"394":[["Raptor Pen","pen.php","hatches into a raptor"]],"409":[["Feed Mill","feedmill.php","4 Feed each"]],"1455":[["Orchard","orchard.php","adds a tree"]]};
const PRODUCED = {"18":[["Worm Habitat","hab.php","hourly",0,[],0,[]]],"21":[["Sawmill","sawmill.php","hourly",0,[],0,[["meal","Hickory Omelette","+20%",755]]]],"22":[["Ironworks","ironworks.php","every 3 minutes",0,[],0,[]]],"26":[["Chicken Coop","coop.php","daily",0,[],0,[]]],"35":[["Sawmill","sawmill.php","hourly",0,[],0,[["meal","Hickory Omelette","+20%",755]]]],"38":[["Ironworks","ironworks.php","every 3 minutes",0,[],0,[]]],"40":[["Quarry","quarry.php","every 10 minutes",0,[],0,[]]],"41":[["Quarry","quarry.php","rarely",1,[],0,[]]],"42":[["Chicken Coop","coop.php","daily",0,[],0,[]]],"44":[["Orchard","orchard.php","daily",0,[],0,[["perk","Forester I","+5%"],["perk","Forester II","+10%"],["perk","Forester III","+5%"],["perk","Forester IV","+10%"]]]],"54":[["Quarry","quarry.php","rarely",1,[],0,[]]],"61":[["Orchard","orchard.php","daily",0,[],0,[["perk","Forester I","+5%"],["perk","Forester II","+10%"],["perk","Forester III","+5%"],["perk","Forester IV","+10%"]]]],"62":[["Orchard","orchard.php","daily",0,[],0,[["perk","Forester I","+5%"],["perk","Forester II","+10%"],["perk","Forester III","+5%"],["perk","Forester IV","+10%"]]]],"63":[["Trout Farm","troutfarm.php","daily",0,[],0,[]]],"77":[["Quarry","quarry.php","rarely",1,[],0,[]]],"80":[["Quarry","quarry.php","rarely",1,[],0,[]]],"85":[["Cow Pasture","pasture.php","daily",0,[],0,[]]],"93":[["Quarry","quarry.php","rarely",1,[],0,[]]],"102":[["Quarry","quarry.php","rarely",1,[],0,[]]],"103":[["Quarry","quarry.php","hourly",0,[],0,[]]],"110":[["Cow Pasture","pasture.php","when you send a cow to the Slaughterhouse",0,[],0,[]]],"120":[["Vineyard","vineyard.php","daily",0,[],0,[]]],"128":[["Hay Field","hayfield.php","every 10 minutes",0,[],0,[]]],"137":[["Cow Pasture","pasture.php","when you send a cow to the Slaughterhouse",0,[],0,[]]],"142":[["Quarry","quarry.php","rarely",1,[],0,[]]],"145":[["Steelworks","steelworks.php","hourly",0,[],0,[]]],"147":[["Steelworks","steelworks.php","rarely",1,[],0,[]]],"152":[["Steelworks","steelworks.php","rarely",1,[],0,[]]],"153":[["Steelworks","steelworks.php","rarely",1,[],0,[]]],"154":[["Steelworks","steelworks.php","rarely",1,[],0,[]]],"164":[["Cow Pasture","pasture.php","daily, with Mariya's Wheelbarrow",0,[],0,[]]],"170":[["Raptor Pen","pen.php","daily",0,[],0,[]]],"175":[["Quarry","quarry.php","rarely",1,[],0,[]]],"191":[["Trout Farm","troutfarm.php","hourly",0,[],0,[]]],"192":[["Trout Farm","troutfarm.php","hourly",0,[],0,[]]],"197":[["Raptor Pen","pen.php","daily",0,[],0,[]]],"202":[["Quarry","quarry.php","every 10 minutes",0,[],0,[]]],"251":[["Ironworks","ironworks.php","rarely",1,[],0,[]]],"263":[["Quarry","quarry.php","rarely",1,[],0,[]]],"275":[["Feed Mill","feedmill.php","1 a minute",0,[],0,[["perk","Feed Boost","fast"]]]],"276":[["Flour Mill","flourmill.php","1 a minute",0,[[71,1]],14.4,[["perk","Flour Power","double"]]]],"277":[["Worm Habitat","hab.php","hourly",0,[],0,[]]],"303":[["Sawmill","sawmill.php","with the Sturdy Saw",0,[],0,[["meal","Hickory Omelette","+20%",755]]]],"304":[["Quarry","quarry.php","rarely",1,[],0,[]]],"338":[["Quarry","quarry.php","rarely",1,[],0,[]]],"339":[["Ironworks","ironworks.php","rarely",1,[],0,[]]],"341":[["Steelworks","steelworks.php","rarely",1,[],0,[]]],"392":[["Steelworks","steelworks.php","hourly",0,[],0,[]]],"498":[["Worm Habitat","hab.php","hourly",0,[],0,[]]],"826":[["Sawmill","sawmill.php","1 a minute",0,[[409,1]],4.8,[["perk","Pine Boost","double"]]]],"890":[["Duck Pond","duckpond.php","daily",0,[],0,[]]],"1134":[["Feed Mill","feedmill.php","rarely, while it makes Feed",1,[],0,[]]],"1298":[["Sugar Cane Mill","sugarmill.php","1 a minute",0,[[1276,7],[628,1]],1,[["perk","Sugar Boost I","fast"],["perk","Sugar Boost II","double"]]]],"1299":[["Sugar Cane Mill","sugarmill.php","instantly",0,[[1094,1],[1298,7]],1,[]]],"1300":[["Sugar Cane Mill","sugarmill.php","instantly",0,[[1094,1],[1298,5]],1,[]]],"1301":[["Sugar Cane Mill","sugarmill.php","instantly",0,[[1094,1],[1298,3]],1,[]]],"1351":[["Duck Pond","duckpond.php","daily",0,[],0,[]]],"1608":[["Trout Farm","troutfarm.php","1 for every 10,000 Trout a day",0,[],0,[]]]};
const QUIZZES = {"4":[[3,"Mercenary"],[4,"17"],[2,"Borgen"],[1,"Money"],[2,"Fishing"],[4,"Soldier"],[4,"III"],[3,"Wise"],[1,"Odd"],[2,"Meals"]],"5":[[3,"52"],[1,"4"],[3,"13"],[4,"12"],[3,"Hearts"],[1,"Spades"],[3,"China"],[4,"Broomstick"]],"6":[[4,"George"],[2,"Buddy"],[1,"Rosalie"],[3,"Thomas"],[2,"Jill"],[1,"Cecil"],[4,"Holger"],[1,"Beatrix"],[2,"Lorn"],[3,"Vincent"]],"8":[[2,"May 2021"],[3,"One by one"],[1,"iOS"],[3,"May 2022"],[2,"Ember Lagoon"],[1,"Haunted House"],[4,"Diamond"],[2,"Auto-Crafting"]],"9":[[3,"Peppers"],[1,"Drum"],[4,"Buddy"],[2,"Lorn"],[4,"Worms"],[3,"2"],[1,"True"],[2,"False"],[4,"200"],[1,"True"]],"10":[[3,"Field Corn"],[4,"None of these"],[2,"Green"],[3,"Teosinte"],[4,"Baseball"],[2,"2"],[4,"Speck Corn"],[1,"Protein"],[4,"4 months"],[1,"95%"]],"11":[[1,"Service"],[3,"Go to Town (Service District) / Help Needed"],[4,"Country Store"],[3,"3"],[2,"Pet them"],[3,"Farm Pond"],[4,"Library"],[1,"Borgen"],[2,"Storehouse"],[4,"Trout / Bait Farm"]],"12":[[2,"Museum"],[4,"100,000,000,000"],[2,"2,147,483,647"],[1,"Crown"],[1,"30 Million"],[3,"20 Million"],[4,"Hatch 150 Raptor eggs"],[2,"Spin the wheel 5,000 times"],[3,"6,125AC"]],"13":[[2,"Harvest Carrots"],[3,"Farm Pond"],[1,"Forest Pond"],[4,"Small Cave"],[3,"Misty Forest"],[1,"Harvest Cucumbers"],[4,"Harvest Radish"],[3,"Small Pond"],[2,"Black Rock Canyon"],[1,"Harvest Leeks"]],"16":[[2,"Musical"],[3,"7"],[1,"Florida"],[4,"Roman"],[2,"Cetus"]],"17":[[2,"October 31st"],[1,"Trick or treat"],[3,"Jack o lantern"],[1,"A ghost"],[3,"Blood"],[3,"Jill"],[4,"Star"],[2,"Rosalie"],[2,"Thomas"],[1,"Ghorgen"],[4,"His digester"],[1,"Chattering teeth"],[1,"Lorn"],[2,"DOBAIR"],[4,"The ground"],[1,"True"],[3,"Herbal tea"],[3,"Cavities"],[2,"Hockey mask"],[1,"Bat"]],"18":[[3,"Food"],[2,"Ice fishing"],[1,"His customers"],[3,"Rosalie"],[4,"A hatch"],[1,"Water"],[4,"Cecil"],[2,"Fachetek"],[3,"Snow globe"],[2,"Christmas trees"],[1,"Reindeer"],[4,"You"],[4,"Always, with Buddy"],[2,"A holiday card"],[1,"Milk and Cookies"],[1,"Rudolph"],[1,"With marshmallows"],[4,"Green"],[3,"Star"],[1,"True"]],"19":[[2,"April 1"],[3,"April Fools!"],[2,"False"],[4,"1582"],[1,"Scotland"],[4,"Poison Drinks"],[1,"Yes"],[3,"Orange Juice"],[1,"Of course!"],[1,"Of course!"]],"20":[[3,"15"],[1,"Amsterdam"],[1,"2"],[4,"Terrible"],[2,"90"],[4,"Arctic"],[2,"Mediterranean Sea"],[1,"Firestream"],[4,"Alkali Metals"],[3,"The Iliad"],[4,"Visit to the Seaside"],[3,"7"],[2,"Hungary"],[4,"Orchid"],[1,"366"],[2,"38"],[1,"New Brunswick"],[4,"Topaz"],[1,"Strange Gem"],[2,"May 12, 2021"]],"21":[[2,"Ferris Bueller's Day Off"],[1,"Napoleon Dynamite"],[4,"School of Rock"],[4,"Clueless"],[4,"Grease"],[3,"Into The Spiderverse"],[2,"Mean Girls"],[4,"Dead Poet's Society"],[3,"Harry Potter and the Sorceror's Stone"],[2,"Billy Madison"]],"22":[[3,"Catalpus Coriander Cluster"],[3,"Cer Craig the Curious"],[3,"Cookies"],[3,"Cepathorf"],[3,"3"],[3,"Crest of Chronology"],[3,"Cast Calm Crater!"],[3,"Chanciness"],[3,"Citrus Compound"],[3,"Nice Try, Star"]],"23":[[1,"A public official authorized to attest to the authenticity of signatures."],[3,"No, that would constiute a possible conflict of interest."],[2,"Confidunt In Dracones"],[1,"Any damages caused by failure or error"],[1,"Ignore dragon sightings and rumors."],[3,"No! They are witnesses to signings, not lawyers!"],[4,"A journal of all notarialacts performed."],[4,"100 billion silver"],[4,"Your uncle's brother'sbest-friend said they're legitimate."],[1,"Absolutely not."],[3,"Your uncle's brother's best-friend's niece said so."]],"24":[[4,"John Spilsbury"],[3,"Dissected Maps"],[1,"Enigmatology"],[2,"January 29"],[2,"No"],[4,"Dissectologists"],[3,"1767"]],"25":[[2,"British Empire"],[3,"July 4th"],[1,"Bastille Day"],[2,"July 14th"],[1,"August 15th"],[3,"September 7th"],[1,"October 3rd"],[2,"China"],[4,"1776"],[1,"South Sudan"]],"26":[[2,"Pomology"],[1,"36"],[4,"10.5 pounds"],[3,"George Washington"],[2,"130"],[3,"Malus Domesticus"],[4,"New York"],[1,"Rosacea"],[2,"Deciduous"],[3,"Aphrodite"]],"27":[[2,"Majora's Mask"],[3,"1986"],[3,"King of Red Lions"],[1,"Twilight Princess"],[4,"Link Between Worlds"],[2,"The Ocarina of Time"],[3,"Rupees"],[1,"Skyloft"],[3,"Epona"],[2,"Spirit Tracks"],[4,"Gerudo"],[3,"Link"]],"28":[[1,"it has too many ears!"],[3,"You thicken me."],[2,"Corn never changes."],[2,"To the moon!"],[3,"Oh well, maize-well eat it!"],[1,"They're a-maize-ing."],[1,"Maize-well keep searching."],[1,"It did."],[4,"Cobble cobble!"],[4,"ear!"]],"29":[[3,"Tatooine"],[1,"His aunt and uncle"],[1,"Obi-Wan"],[2,"C-3PO"],[1,"Astromech droid"],[3,"The Force"],[4,"An elegant weapon for a more civilized age"],[2,"Mos Eisley"],[1,"Han Solo"],[3,"Millennium Falcon"],[4,"R2-D2"],[2,"The Death Star"],[1,"Darth Vader"],[4,"Luke Skywalker"],[1,"Han"]],"30":[[3,"Thackery Binx"],[2,"Henry Selick"],[4,"Frankenstein"],[1,"Fatso"],[3,"Three times"],[1,"The Stay Puft Marshmallow Man"],[4,"Buttons"],[2,"Debbie Reynolds"],[3,"Adam Sandler"],[1,"Cousin Itt"],[4,"William Shatner"],[2,"Zero"],[1,"Ghost"],[3,"Bing Crosby"],[4,"Bette Midler"]],"31":[[1,"Ocarina"],[2,"Bongo"],[1,"Saria"],[4,"7"],[1,"100"],[2,"Owl"],[3,"Sun's Song"],[3,"Nothing"],[1,"Your ears get pierced."],[1,"The Great Deku Tree"]],"32":[[2,"Helgen"],[1,"Balgruuf the Greater"],[4,"Unrelenting Force"],[3,"Dovahkiin, aka the Last Dragonborn"],[2,"7,000"],[2,"Aela the Huntress"],[2,"The Night Mother’s coffin"],[1,"Blood and silver"],[4,"BEACON"],[3,"Serana"],[3,"M’aiq the Liar"],[2,"The Notched Pickaxe"],[1,"The Nightingales"],[1,"Hermaeus Mora"],[4,"Neloth"]]};
const WELL = {"37":[[1054,25.0],[1057,25.0],[252,25.0],[214,25.0]],"41":[[54,25.0],[143,25.0],[80,25.0],[94,25.0]],"116":[[188,33.33],[123,33.33],[117,33.33]],"123":[[247,8.33],[215,8.33],[245,8.33],[259,8.33],[287,8.33],[207,8.33],[389,8.33],[282,8.33],[342,8.33],[339,8.33],[284,8.33],[354,8.33]],"147":[[177,33.33],[148,33.33],[168,33.33]],"148":[[176,25.0],[338,25.0],[147,25.0],[149,25.0]],"149":[[177,33.33],[150,33.33],[151,33.33]],"150":[[172,33.33],[281,33.33],[149,33.33]],"151":[[176,25.0],[338,25.0],[150,25.0],[152,25.0]],"152":[[172,25.0],[281,25.0],[153,25.0],[156,25.0]],"153":[[281,33.33],[154,33.33],[156,33.33]],"154":[[172,33.33],[155,33.33],[156,33.33]],"155":[[172,33.33],[154,33.33],[156,33.33]],"156":[[152,33.33],[154,33.33],[155,33.33]],"157":[[159,20.0],[189,20.0],[262,20.0],[161,20.0],[147,20.0]],"159":[[189,25.0],[262,25.0],[161,25.0],[168,25.0]],"161":[[189,25.0],[262,25.0],[172,25.0],[157,25.0]],"168":[[212,25.0],[259,25.0],[339,25.0],[243,25.0]],"170":[[108,33.33],[111,33.33],[289,33.33]],"172":[[242,33.33],[281,33.33],[151,33.33]],"176":[[281,25.0],[147,25.0],[148,25.0],[168,25.0]],"177":[[147,25.0],[148,25.0],[153,25.0],[168,25.0]],"188":[[135,33.33],[273,33.33],[214,33.33]],"189":[[242,33.33],[159,33.33],[262,33.33]],"212":[[242,25.0],[273,25.0],[243,25.0],[280,25.0]],"213":[[215,33.33],[258,33.33],[214,33.33]],"214":[[288,33.33],[273,33.33],[243,33.33]],"215":[[213,25.0],[273,25.0],[339,25.0],[214,25.0]],"241":[[188,33.33],[242,33.33],[177,33.33]],"242":[[172,33.33],[281,33.33],[176,33.33]],"243":[[293,20.0],[212,20.0],[258,20.0],[339,20.0],[272,20.0]],"245":[[177,25.0],[147,25.0],[148,25.0],[243,25.0]],"246":[[274,25.0],[273,25.0],[342,25.0],[243,25.0]],"247":[[245,25.0],[177,25.0],[246,25.0],[168,25.0]],"251":[[339,25.0],[243,25.0],[168,25.0],[272,25.0]],"258":[[247,25.0],[294,25.0],[245,25.0],[246,25.0]],"259":[[246,25.0],[342,25.0],[251,25.0],[280,25.0]],"262":[[242,25.0],[159,25.0],[281,25.0],[161,25.0]],"264":[[54,25.0],[41,25.0],[178,25.0],[94,25.0]],"272":[[212,25.0],[301,25.0],[273,25.0],[342,25.0]],"273":[[247,20.0],[296,20.0],[212,20.0],[339,20.0],[168,20.0]],"280":[[247,14.29],[288,14.29],[290,14.29],[296,14.29],[259,14.29],[246,14.29],[148,14.29]],"281":[[172,33.33],[176,33.33],[153,33.33]],"282":[[285,25.0],[283,25.0],[151,25.0],[284,25.0]],"283":[[286,25.0],[287,25.0],[152,25.0],[282,25.0]],"284":[[285,25.0],[283,25.0],[156,25.0],[282,25.0]],"285":[[286,25.0],[287,25.0],[155,25.0],[282,25.0]],"286":[[285,25.0],[287,25.0],[283,25.0],[154,25.0]],"287":[[283,25.0],[153,25.0],[282,25.0],[284,25.0]],"288":[[291,33.33],[290,33.33],[296,33.33]],"289":[[170,33.33],[164,33.33],[179,33.33]],"292":[[1053,25.0],[1058,25.0],[288,25.0],[296,25.0]],"294":[[1055,25.0],[1057,25.0],[295,25.0],[290,25.0]],"296":[[295,25.0],[292,25.0],[293,25.0],[1060,25.0]],"305":[[256,50.0],[473,50.0]],"315":[[340,100]],"342":[[348,33.33],[351,33.33],[354,33.33]],"346":[[331,33.33],[335,33.33],[347,33.33]],"349":[[65,16.67],[232,16.67],[465,16.67],[138,16.67],[250,16.67],[207,16.67]],"351":[[361,33.33],[356,33.33],[354,33.33]],"354":[[351,33.33],[369,33.33],[357,33.33]],"355":[[361,33.33],[271,33.33],[362,33.33]],"356":[[358,25.0],[359,25.0],[360,25.0],[357,25.0]],"357":[[356,33.33],[354,33.33],[240,33.33]],"358":[[44,25.0],[359,25.0],[362,25.0],[370,25.0]],"359":[[358,33.33],[362,33.33],[370,33.33]],"361":[[371,33.33],[369,33.33],[370,33.33]],"363":[[331,33.33],[335,33.33],[347,33.33]],"364":[[371,33.33],[335,33.33],[370,33.33]],"369":[[361,33.33],[335,33.33],[370,33.33]],"370":[[123,33.33],[358,33.33],[359,33.33]],"372":[[361,33.33],[355,33.33],[177,33.33]],"378":[[334,33.33],[75,33.33],[375,33.33]],"379":[[185,33.33],[86,33.33],[84,33.33]],"382":[[471,50.0],[362,50.0]],"384":[[103,33.33],[522,33.33],[40,33.33]],"389":[[475,33.33],[479,33.33],[478,33.33]],"418":[[441,25.0],[491,25.0],[687,25.0],[443,25.0]],"456":[[474,33.33],[393,33.33],[628,33.33]],"457":[[462,33.33],[463,33.33],[464,33.33]],"458":[[463,33.33],[466,33.33],[455,33.33]],"459":[[461,50.0],[456,50.0]],"460":[[458,33.33],[457,33.33],[456,33.33]],"461":[[458,33.33],[457,33.33],[466,33.33]],"462":[[458,33.33],[465,33.33],[463,33.33]],"463":[[458,33.33],[461,33.33],[466,33.33]],"464":[[460,33.33],[462,33.33],[457,33.33]],"465":[[459,33.33],[462,33.33],[461,33.33]],"466":[[465,33.33],[463,33.33],[464,33.33]],"475":[[479,33.33],[389,33.33],[478,33.33]],"478":[[474,33.33],[479,33.33],[389,33.33]],"479":[[475,33.33],[389,33.33],[478,33.33]],"492":[[481,50.0],[455,50.0]],"536":[[540,33.33],[539,33.33],[538,33.33]],"581":[[505,33.33],[380,33.33],[241,33.33]],"592":[[540,33.33],[611,33.33],[594,33.33]],"675":[[615,33.33],[599,33.33],[594,33.33]],"677":[[680,33.33],[678,33.33],[679,33.33]],"1065":[[294,6.25],[291,6.25],[1054,6.25],[1055,6.25],[1056,6.25],[1057,6.25],[1053,6.25],[295,6.25],[1058,6.25],[288,6.25],[1059,6.25],[292,6.25],[290,6.25],[293,6.25],[1060,6.25],[296,6.25]],"1176":[[861,100]],"1195":[[861,100]]};
const BORGEN = {"43":[["2023-01-18",1],["2023-02-15",1],["2023-03-15",1],["2023-05-03",1]],"44":[["2022-04-13",1],["2022-05-04",1],["2022-11-09",1],["2022-12-21",1],["2023-04-19",1]],"46":[["2022-11-16",2],["2023-02-22",2]],"48":[["2026-11-25",5]],"53":[["2023-05-03",3]],"62":[["2022-12-28",4],["2023-03-29",4]],"65":[["2022-06-29",3],["2026-11-25",25]],"67":[["2023-03-22",25]],"69":[["2026-11-25",40]],"75":[["2022-04-20",6],["2022-05-11",6],["2022-10-05",5],["2022-10-26",5],["2022-11-09",5],["2022-12-07",5],["2023-01-11",5],["2023-03-01",5]],"78":[["2022-04-27",1],["2022-06-01",1],["2022-07-13",1],["2022-12-14",1],["2023-04-05",1]],"84":[["2022-04-27",5],["2022-05-11",5],["2022-06-01",5],["2022-06-15",5],["2022-06-29",5],["2022-10-26",6],["2023-02-22",6],["2023-04-05",6]],"85":[["2023-05-17",15]],"86":[["2022-05-18",5],["2022-08-17",5],["2022-08-24",5],["2023-02-08",5]],"92":[["2023-05-17",2]],"107":[["2022-06-15",8],["2022-08-24",8]],"108":[["2022-08-10",3]],"110":[["2023-02-15",5],["2023-04-19",5],["2023-05-17",5]],"111":[["2023-05-10",1]],"117":[["2022-04-13",10],["2022-10-05",10],["2023-03-01",10]],"120":[["2022-05-04",5],["2022-05-25",4],["2022-09-21",4],["2023-01-11",4],["2023-02-15",4]],"121":[["2022-06-29",250],["2022-08-03",250],["2023-04-05",250]],"141":[["2022-09-28",30],["2023-05-10",30]],"144":[["2022-07-06",8],["2022-11-09",8],["2023-01-25",8],["2023-02-22",8],["2023-05-17",8]],"153":[["2022-05-25",100],["2023-01-11",100]],"155":[["2022-11-16",100]],"156":[["2022-05-18",100],["2022-08-03",100]],"160":[["2022-06-15",20]],"161":[["2022-09-28",30],["2022-11-09",30]],"162":[["2022-09-21",30]],"164":[["2022-06-29",1],["2022-07-20",1],["2022-10-19",1],["2023-01-04",1]],"170":[["2022-10-19",1],["2022-11-09",1],["2023-01-04",1],["2023-03-29",1]],"171":[["2023-05-17",7]],"172":[["2022-05-11",25],["2022-06-29",25]],"175":[["2022-08-24",400],["2022-08-31",400]],"176":[["2022-08-17",25],["2023-04-05",25]],"177":[["2022-07-06",50],["2023-01-11",50],["2023-04-05",50]],"178":[["2022-08-10",4]],"179":[["2022-07-06",3]],"185":[["2022-04-20",3],["2022-06-01",3],["2023-01-11",3],["2023-01-18",3]],"188":[["2023-03-22",150]],"194":[["2022-04-20",3],["2022-05-11",3],["2022-05-25",3],["2022-08-31",3],["2022-11-16",3],["2023-02-15",3]],"203":[["2023-03-22",9],["2023-04-19",9]],"207":[["2023-02-08",50]],"225":[["2022-06-15",200]],"228":[["2022-06-01",200]],"230":[["2022-05-11",200],["2023-03-01",200],["2023-03-22",200]],"242":[["2022-06-29",7],["2022-09-21",7],["2023-05-03",7]],"250":[["2022-04-13",25],["2022-04-20",25],["2022-05-04",25],["2022-06-29",25],["2022-08-03",25],["2022-11-16",25],["2023-01-04",25],["2023-04-19",25]],"251":[["2022-06-15",10],["2022-07-06",10],["2022-10-05",10]],"254":[["2023-02-08",100]],"256":[["2022-05-25",50],["2023-02-08",50]],"259":[["2022-10-28",250],["2022-10-29",250],["2022-11-02",250]],"263":[["2022-08-31",10],["2023-01-04",10],["2023-03-01",10],["2023-03-22",50]],"264":[["2023-02-08",10]],"268":[["2022-06-01",100],["2022-09-21",100]],"270":[["2022-09-21",75]],"281":[["2022-05-04",75],["2022-05-25",75],["2023-01-25",75],["2023-04-05",75]],"285":[["2022-10-05",5],["2022-11-16",5],["2023-01-25",5]],"298":[["2022-06-29",1000]],"303":[["2022-08-17",8],["2023-02-08",8]],"304":[["2022-07-06",1],["2022-11-30",1],["2023-01-25",1]],"305":[["2022-05-18",75],["2022-06-29",50],["2022-08-03",50],["2023-01-11",50],["2026-11-25",50]],"320":[["2023-05-10",5]],"331":[["2022-05-04",50]],"335":[["2022-04-13",80],["2022-05-18",80]],"337":[["2022-06-01",25]],"338":[["2022-10-28",30],["2022-10-29",30],["2022-11-02",30],["2023-01-11",30]],"339":[["2022-04-13",65],["2022-04-20",65],["2022-05-11",55],["2022-08-24",45]],"342":[["2022-07-06",25],["2022-11-16",25]],"349":[["2022-06-15",50],["2022-08-24",50],["2022-09-21",50],["2023-05-17",50]],"352":[["2023-05-03",50]],"355":[["2022-10-28",20],["2022-10-29",20],["2022-11-02",20]],"358":[["2022-10-26",3],["2022-10-28",3],["2022-10-29",3],["2022-11-02",3]],"359":[["2022-10-26",3],["2022-10-28",3],["2022-10-29",3],["2022-11-02",3]],"361":[["2022-10-28",40],["2022-10-29",40],["2022-11-02",40]],"367":[["2022-10-29",1000],["2022-11-02",1000]],"370":[["2022-10-26",3],["2022-10-28",3],["2022-10-29",3],["2022-11-02",3]],"375":[["2023-01-25",250],["2023-03-01",250]],"379":[["2022-05-18",50],["2022-08-03",40],["2022-08-17",40],["2022-09-28",30],["2022-11-16",30],["2023-01-25",25],["2023-03-01",25],["2023-05-10",25],["2026-11-25",45]],"382":[["2022-10-28",50],["2022-10-29",50],["2022-11-02",50],["2022-11-09",50],["2023-03-22",40]],"384":[["2022-04-13",100],["2022-08-24",100]],"387":[["2022-08-03",3]],"389":[["2022-10-28",250],["2022-10-29",250],["2022-11-02",250]],"390":[["2022-04-20",15],["2022-11-09",15],["2023-01-04",15],["2023-03-01",15]],"391":[["2026-11-25",125]],"392":[["2022-05-25",5],["2022-07-06",5],["2022-08-24",7],["2022-12-07",7]],"409":[["2022-12-07",5]],"412":[["2022-04-27",100],["2022-12-07",25]],"420":[["2022-12-07",250]],"425":[["2022-12-07",10]],"427":[["2023-04-19",15]],"447":[["2022-12-07",300]],"452":[["2022-09-28",30]],"459":[["2022-04-27",250]],"465":[["2022-04-13",30],["2022-05-18",30]],"473":[["2023-01-04",50]],"475":[["2022-05-04",100],["2022-06-15",100],["2022-07-06",100],["2022-08-03",100],["2023-01-25",100],["2023-05-03",100]],"478":[["2022-05-04",300]],"479":[["2022-10-28",100],["2022-10-29",100],["2022-11-02",100]],"488":[["2023-02-15",25]],"499":[["2023-03-22",5]],"505":[["2022-09-28",30]],"523":[["2022-04-27",500]],"530":[["2022-04-20",250]],"536":[["2022-09-28",30],["2023-02-08",30]],"537":[["2022-06-01",50]],"616":[["2022-08-31",25]],"623":[["2022-08-31",15]],"630":[["2023-01-04",175]],"641":[["2022-10-26",8]],"660":[["2026-11-25",150]],"667":[["2022-10-28",25],["2022-10-29",25],["2022-11-02",25]],"725":[["2026-11-25",200]],"852":[["2026-11-25",500]],"1319":[["2026-11-25",500]],"1324":[["2026-11-25",100]]};
const WELL_LIBRARY = ["Wishing Well","WW Wants","Wishing Well Curios","Wishing Well Tips","Murky WW","WW Drops Table"];
const ADVENTURES = {"1":{"e":[{"n":"Bad ending 1","k":"b","s":["=Refuse to Go"]},{"n":"Bad ending 2","k":"b","s":["=Go with Buddy","=Dark Woods","=Left|Left path|Go left","=Climb Tree","=Jump Down"]},{"n":"Good ending 1","k":"g","s":["=Go with Buddy","=Castle Ruins","=Cross Bridge|Cross the bridge","=Look into home|Look in a home","=Back|Go back","=Storage Areas|Check the storage areas","=Unlock Door|Unlock storage area"]},{"n":"Good ending 2","k":"g","s":["=Go with Buddy","=Castle Ruins","=Sewer Drain","=Help with the lid","=Go into the sewers",["=Left|Left path|Go left",2]]},{"n":"Good ending 3","k":"g","s":["=Go with Buddy","=Dark Woods","=Right|Go right|Right path",["=Back|Go back",2],"=Castle Ruins","=Sewer Drain","=Help with the lid","=Go into the sewers","=Left|Left path|Go left","=Straight|Go straight|Straight path","=Enter Strange Door|Strange door","=Continue"]},{"n":"Good ending 4","k":"g","s":["=Go with Buddy","=Small Cave","=Straight|Go straight|Straight path","=Behind the Waterfall|Go behind the waterfall"]},{"n":"Good ending 5","k":"g","s":["=Go with Buddy","=Small Cave","=Straight|Go straight|Straight path","=Right|Go right|Right path","=Continue"]},{"n":"Good ending 6","k":"g","s":["=Go with Buddy","=Dark Woods","=Left|Left path|Go left","=Climb Tree","=Keep Climbing","=Follow Buddy"]},{"n":"Good ending 7","k":"g","s":["=Go with Buddy","=Castle Ruins","=Cross the bridge","=Enter the main castle area","=Look around the room","=Go back","=Continue Adventure","=Castle Ruins","=Tower entrance","=Clear Rubble","=Use the Zip Line","=Take the left path","=Setup Camp","=Continue","=Enter the cave","=Continue with Torch","=Go left","=Flip Switch","=Go back","=Go right","=Continue","=Take stone","=Continue","=Give Buddy the Green Stone"],"w":["Alternate start: Go with Buddy -> Castle Ruins -> Sewer Drain -> Help with lid -> Go into the sewers -> Straight path -> Go up ladder -> Look around the room…(continue what’s written above after look around the room)"],"r":[[797,1]]}],"n":"Buddy's Adventure","lib":"Buddy's Adventure"},"2":{"e":[{"n":"Good ending 1","k":"g","s":[["W",2],"N","E"],"r":[[65,25]]},{"n":"Good ending 2 (Runestone 11 ending)","k":"g","s":[["W",2],["N",2],"W",["N",2],"E",["N",2],"E","S"],"r":[[602,1]]},{"n":"Good ending 3","k":"g","s":[["W",2],["N",2],"W","S","W",["S",2],"W"],"r":[[75,100],[193,100],[145,50],[36,100],[392,10]]},{"n":"Good ending 4","k":"g","s":[["W",2],["N",2],"W","S",["W",3],["N",2],"=Pick up trout","=CONTINUE","W",["S",3],["W",2],["N",2],"W","=Put trout in water"],"r":[[500,20],[194,100],[277,200]]},{"n":"Good ending 5","k":"g","s":[["W",2],["N",2],"W","S",["W",3],["N",2],"(DO NOT pick up trout","W",["S",2],"(Your Items: Stone Key",["N",2],"E","=Pick up trout","=CONTINUE","W",["S",3],"E","=Use Zipline","W",["S",2],"E",["S",2],["W",2],"=Exit the Maze"],"r":[[668,1]]},{"n":"Good ending 6 (free gold ending)","k":"g","s":[["W",2],["N",2],"W","S",["W",3],["N",2],"(DO NOT pick up trout","W",["S",2],"(Your Items: Stone Key",["N",2],"E","=Pick up trout","=CONTINUE","W",["S",3],["E",2],["N",2],["E",2],"(Your Items: Stone Key, Wooden Key",["W",2],["S",2],"W","=Use Zipline","W",["S",2],"E",["S",2],"W","=Use Zipline","N"],"r":[[509,1],[500,50],[508,50],[84,100],[653,50]]},{"n":"Good ending 7","k":"g","s":[["N",3],"E","N",["E",2],"(Your Items: Toilet Paper",["W",2],"S","W",["S",3],["E",2],"S",["E",2],"=Give TP"],"r":[[382,100]]},{"n":"Good ending 8","k":"g","s":[["N",3],"E","N","E","S",["E",3],"(Your Items: Black Marble",["W",3],"N","W","S","W",["S",6],["W",2],"S","=Give Black Marble"],"r":[[583,1]]},{"n":"Good ending 9","k":"g","s":[["N",3],"E","N","E","S",["E",2],["N",2],"W",["N",2],["E",2]],"r":[[346,3],[363,3],[573,3]]},{"n":"Good ending 10","k":"g","s":[["W",2],["N",2],"W","S",["W",3],["N",2],"E","S","E",["N",2],"W","=Take one piece"],"r":[[359,25],[361,10],[370,15],[665,5]]},{"n":"Good ending 11","k":"g","s":[["S",3],["W",2],"S","E","(Your Items: Small Key","W","N","E",["N",2],"W",["N",3],"W","S",["W",3],["N",2],"W","=Unlock fancy box"],"r":[[84,50],[112,10],[587,25]]},{"n":"Bad ending 1","k":"b","s":[["W",2],["N",2],"W","S",["W",3],["N",2],"E","S","E",["N",2],"W","(take all"]},{"n":"Bad ending 2","k":"b","s":[["N",3],"E",["N",3],"W",["S",2],"W","S","W"]},{"n":"Bad ending 3","k":"b","s":[["E",2],["S",2],"W"]},{"n":"Bad ending 4","k":"b","s":[["W",2],["N",2],"W","S",["W",3],["N",2],"W",["S",2],["N",2],"E","(trout","W",["S",3],"E","(stonezip","W",["S",3]]},{"n":"Bad ending 5","k":"b","s":[["E",2],["N",2],["E",4],["N",2],"W",["N",2],"W"]}],"n":"Jill's Corn Maze","lib":"Jill's Corn Maze"},"4":{"e":[{"n":"Good ending 1","k":"g","s":["=Decline to Help"]},{"n":"Good ending 2","k":"g","s":[["S",5]]},{"n":"Good ending 3","k":"g","s":[["S",4],"W",["S",2],"W","S","(apple","S","=ENTER TRADING POST","=LOOK AROUND","(carrots","=LEAVE","W","=ENTER STABLE","=LOOK AROUND","(bag of straw","E",["N",3],["E",2],["N",2],"W",["N",3],"=BEGIN LURE","=ADD APPLES","=ADD CARROTS","=LAST, BUT NOT LEAST"],"r":[[444,1]]},{"n":"Good ending 4","k":"g","s":["E",["N",3]]},{"n":"Good ending 5","k":"g","s":["=LFC|Let's Find Comet!","E","W",["S",4],"W",["S",2],["W",4],"S","=Examine the cleft","W",["N",4],["E",3],"N","=Touch the glowing mushroom","(Go through any of the 3 doors besides Cocoa or Feast. Repeat two more times to get all 3 doors"]},{"n":"Bad ending 1","k":"b","s":[["N",2]]},{"n":"Bad ending 2","k":"b","s":["=LFC|Let's Find Comet!","E","W",["S",4],"W",["S",2],["W",4],"S","=Examine the cleft","W",["N",4],["E",3],"N","=Touch the glowing mushroom","=Go through feast door"]},{"n":"Bad ending 3","k":"b","s":[["S",4],"W",["S",2],"W","S","E"]}],"notes":["Not official and subject to changes and revisions"],"n":"Late Nights and Lost Reindeer","lib":"Late Nights and Lost Reindeer"},"5":{"e":[{"n":"Bunny Slot","k":"g","s":["W","E",["N",2],["W",2],["S",4],"(Place chocolate rabbit"],"r":[[753,3]],"w":["The bunny slot requires a Chocolate Bunny, which you can get from the mailbox password \"huggable.\""]},{"n":"Perfect, West Side Eggs","k":"g","s":["W","E",["N",2],"W","S","N","W",["S",3],"E","W",["N",3],["E",2],["S",2]],"r":[[521,1]]},{"n":"South","k":"g","s":["W","E","S"],"r":[[753,1]]},{"n":"Perfect, East Side Eggs","k":"g","s":["W","E",["N",2],"E","S","E",["S",2],"W","S","E",["N",4],["W",2],["S",2]],"r":[[529,1]]},{"n":"Bad","k":"b","s":["W",["E",2]]}],"src":"The Library's page has a map, not written paths: these are the directions in the map's own table.","n":"Eggstra Special Egg Hunt","lib":"Eggstra Special Egg Hunt!"},"6":{"e":[{"n":"Meal","k":"g","s":["N","E",["N",5],"(You are now in the cafeteria.",["E",2],"S","=Take Dollar Bill","N","E","S","=Give Dollar Bill","(Your Items: Cafeteria Office Key, Meal Ticket","N",["W",2],["N",2],"=Give Meal Ticket"],"r":[[778,1],[61,100],[44,100],[62,100],[803,100],[781,1]]},{"n":"Secret Office","k":"g","s":["N","E","N","E","=Open Closet","=Take Janitor’s Key","=Go Back","W",["N",4],"(You are now in the cafeteria","E","S","=Find Quarter","N","E","S","=Take Dollar Bill","(Your Items: Janitor’s Key, Quarter, Dollar Bill","N","E","S","=Give Dollar Bill","(Your Items: Janitor’s Key, Quarter, Cafeteria Office Key, Meal Ticket","N","E","N","E","(You are now in the kitchen","E","S","=South to Cafeteria Office","=Go to Office Desk","(Your Items: Janitor’s Key, Quarter, Meal Ticket, Janitor’s Waterbottle","=Go Back","=Leave Cafeteria Offices","N",["W",2],"N","=Give Waterbottle","(Your Items: Janitor’s Key, Quarter, Meal Ticket, Hall Pass B","S",["W",4],["S",6],"(You are in the school lobby",["W",5],"(You are at the ‘TEACHER'S LOUNGE!’","=Open Lounge","=Select Sporterade","(Your Items: Janitor’s Key, Meal Ticket, Hall Pass B, Sporterade","=Go Back",["E",5],"(You are in the school lobby again",["N",5],"(You are back in the cafeteria","E","S","=Find Quarter","(Your Items: Janitor’s Key, Meal Ticket, Hall Pass B, Sporterade, Quarter","N","W",["S",5],["W",5],"(You are at the ‘TEACHER'S LOUNGE!’ again","=Open Lounge","=Select Grape Soda","(Your Items: Janitor’s Key, Meal Ticket, Hall Pass B, Sporterade, Grape Soda","=Go Back",["E",3],"S","(You are on the playground path","S",["W",8],["N",2],"(You are in the center of the playground","N",["W",2],"N","=Give Sporterade","(Your Items: Janitor’s Key, Meal Ticket, Hall Pass B, Grape Soda, Hall Pass A","S",["E",2],"S","(You are in the center of the playground",["S",2],["E",8],["N",8],"=Spill Grape Soda","S","W","N","=Open the Lockbox","(Your Items: Janitor’s Key, Meal Ticket, Hall Pass B, Hall Pass A, Secret Cafeteria Key","S","E",["S",4],["E",2],["N",4],["E",4],"S","=Open Door",["E",3],"(You are at the guestbook",["N",5]],"r":[[810,1],[241,25],[120,100],[366,25],[491,50],[756,3],[725,20],[616,100]]},{"n":"Swing","k":"g","s":["N","W","S","(You are on the playground path","S",["W",7],"(The playground!",["N",8],"W",["S",2],"=Swing",["=Go Higher",2],"=Jump!!!","=Drop Down"],"r":[[814,1],[508,20],[375,25],[500,20],[616,100]]},{"n":"Merry-Go-Round","k":"g","s":["N","W","S","(You are on the playground path","S",["W",7],"(The playground!",["W",3],["N",2],"=Start Spinning the Merry-go-round","S","=Spin the Merry-go-round faster","S","=Speed up the Merry-go-round","E","=Spin the Merry-go-round Even Faster!","E","=Spin the Merry-go-round Even Faster","N","=Spin the Merry-Go-Round Dangerously Fast","N","=Spin the Merry-Go-Round Extremely Fast","W","=Spin the Merry-Go-Round Faster Than Seems Safe","=Pick Up The Shiny"],"r":[[84,50],[123,50],[177,25],[298,1]]},{"n":"Milk","k":"g","s":["N","E","N","E","=Open Closet","=Take Janitor’s Key","=Go Back","W",["N",4],"(You are at the cafeteria","E","S","=Find Quarter","(Your Items: Janitor’s Key, Quarter","N","W",["S",5],"(You are in the school lobby",["W",5],"(You are at the ‘TEACHER’S LOUNGE!’","=Open Lounge","=Select Milk","(Your Items: Janitor’s Key, Milk","=Go Back",["E",3],"N",["W",2],["N",2],"W","=Take Pencil","(Your Items: Janitor’s Key, Milk, Pencil","W","S","=Go To Teacher","(Your Items: Janitor’s Key, Pencil",["W",2],"=Give Timmy Pencil","=Give Pencil"],"r":[[814,1],[761,1],[263,50],[380,25],[85,50],[623,50]]},{"n":"Unicorn Key","k":"g","s":["N","E","N","E","=Open Closet","=Take Janitor’s Key","=Go Back","W",["N",4],"(You are in the cafeteria","E","S","=Find Quarter","(Your Items: Janitor’s Key, Quarter","N","E","S","=Take Dollar Bill","(Your Items: Janitor’s Key, Quarter, Dollar Bill","N",["W",2],["S",5],"(You are in the school lobby",["W",5],"(You are at the ‘TEACHER’S LOUNGE!’","=Open Lounge","=Insert quarter","=Smack the Machine","=Insert Dollar Bill","(Your Items: Janitor’s Key, Green Ring","=Go Back",["E",5],"(You are in the school lobby",["N",2],["E",5],["S",2],"=Go Into Closet",["E",2],["N",2],"E","S",["E",2],"N","W","N","E","(You are at a small shrine","W","S","E","S",["W",2],"N",["W",2],"S","W",["N",2],"E",["N",2],"W",["N",5],["E",2],"S","(You are at a small shrine","N",["W",2],"S","E","S",["E",6],"S",["E",2],["S",5],["E",2],"S","E","N","(You are at a small shrine","S","W","N",["W",2],["N",5],["E",3],["=Go Forward",3],"=Enter Glowing Wardrobe"],"r":[[818,1],[814,1],[802,1]]},{"n":"Write Something","k":"g","s":["N","E","N","E","=Open Closet","=Take Janitor’s Key","=Go Back","W",["N",4],"(You are in the cafeteria","E","S","=Find Quarter","(Your Items: Janitor’s Key, Quarter","N","E","S","=Take Dollar Bill","(Your Items: Janitor’s Key, Quarter, Dollar Bill","N",["W",2],["S",5],"(You are in the school lobby",["W",5],"(You are at the ‘TEACHER’S LOUNGE’","=Open Lounge","=Insert Quarter","=Smack the Machine","=Insert Dollar Bill","(Your Items: Janitor’s Key, Green Ring","=Go Back",["E",3],"(You are in the middle of the school","N",["W",2],["N",2],"W","=Take Pencil","(Your Items: Janitor’s Key, Green Ring, Pencil","E",["S",2],["E",4],"(You are at the signposts","N",["E",5],["S",2],"=Go Into Closet",["E",2],["N",2],"W","S","W",["N",2],"E",["N",2],"E","N",["E",5],["S",3],"W","=Write Something Here"],"r":[[619,100],[803,1],[349,1]]},{"n":"Milk","k":"b","s":["N","E","N","E","(!","W",["N",4],"E","S","(!","N","W",["S",5],["W",5],"=Buy Milk",["E",3],["S",2],["W",8],["N",3],["W",2],"N","(!"]},{"n":"Water","k":"b","s":["N","E",["N",5],["E",2],"S","(!","N","E","S","(!","N","E","N",["E",2],["S",2],"(!","N",["W",6],["S",6],["W",2],["S",2],["W",8],["N",3],["W",2],"N","(!"]},{"n":"Swing","k":"b","s":["N","W",["S",2],["W",7],["N",8],["W",2],["S",2],"(!"]},{"n":"Lock box","k":"b","s":["N","E","N","E","(!","W",["N",4],"E","S","(!","N","E","S","(!","N","E","S","(!","N","E","N",["E",2],["S",2],"(!","N",["W",2],"N","(!","S",["W",4],["S",6],["W",5],"=Buy Sportsade",["E",5],["N",5],"E","S","(!","N","W",["S",5],["W",5],"=Buy Grape soda",["E",3],["S",2],["W",8],["N",3],["W",2],"N","(!","S",["E",2],["S",3],["E",8],"N","(!","N","(!","N","(!","N","(!","N","(!","N","(!","N","(!","N","(!","S","W","N","(!"]},{"n":"Spider","k":"b","s":["N","E","N","E","(!","W",["N",4],"E","S","(!","N","E","S","(!","N","E","S","(!","N","E","N",["E",2],["S",2],"(!","N",["W",2],"N","(!","S",["W",4],["S",6],["W",5],"=Buy Sportsade",["E",5],["N",5],"E","S","(!","N","W",["S",5],["W",5],"=Buy Grape soda",["E",3],["S",2],["W",8],["N",3],["W",2],"N","(!","S",["E",2],["S",3],["E",8],"N","(!","N","(!","N","(!","N","(!","N","(!","N","(!","N","(!","N","(!","S","W","N","(!","S","E",["S",4],["E",2],["N",2],["E",3],"(!"]}],"n":"Roaming the Halls","lib":"Roaming the Halls"},"7":{"e":[{"n":"Effigy head","k":"g","s":["N",["W",4],"N","W","S","W",["N",2],"E",["N",3],"W",["N",2],["E",3],"N","E","S","(!","N","W","S",["W",2],"N","E","(!","N","W","N","E","N","E","S","E","N","(!"],"r":[[1014,1],[1092,1]]},{"n":"Boulder","k":"g","s":[["N",7],["E",2],["N",3],["E",3],["N",2],["W",2],"S","W","N",["W",2],"S","W","N","(!","S","E","=dodge north","S",["E",3],"=carefully go east"],"r":[[1108,1],[1101,1]]},{"n":"Trial","k":"g","s":[["N",7],["E",2],["N",3],["E",2],"N","=shortcut to trial","=take strange stick","E","=go through door",["E",2],"=Kneel Silently","=walk fwd slowly","=move fwd","=wait for a better idea","=play the instrument","=go forward","=open the door and close your eyes","=keep your eyes closed","=keep eyes closed","=open your eyes","=take the effigy","=take the strange effigy"],"r":[[1015,1]],"w":["You must complete the 2 steps above for the Trial ending to work as expected as the maze changes after getting the Strange Temple Necklace and Cursed Effigy Head!"]},{"n":"Treasure room","k":"g","s":["N",["W",4],["N",2],"E","S",["E",3],"N","W","N","(!","S","W",["N",2],"E","N",["W",2],["S",2],"W","N","(!","N","W","S","W","(!","E","N","W",["N",2],["E",3],"N","E","S","(!","N","W","S",["W",3],["N",2],"(!",["N",2],"(!",["S",3],"(!",["S",3],["E",2],"N",["E",3],["N",2],"E",["S",2],["E",2],["N",3],["E",2],"S","(!","N",["W",2],["S",3],["W",2],["N",2],"W",["S",2],["W",3],["S",3],"E",["N",2],["E",2],"S","W",["S",2],["E",2],["N",3],["E",3],"S",["E",2],"S","W","S","E",["S",2],"W","N",["W",3],"S",["E",2],"(!"],"r":[[887,3],[508,300],[1092,3],[379,300]],"alt":[1014,["N",["W",4],"N","W","S","W",["N",2],"E","N","W","N","(!","E","N","W",["N",2],["E",3],"N","E","S","(!","N","W","S",["W",3],["N",2],"(!",["N",2],"(!",["S",3],"(!",["S",3],["E",2],"N",["E",3],["N",2],"E",["S",2],["E",2],["N",3],["E",2],"S","(!","N",["W",2],["S",3],["W",2],["S",4],"W","N","(!","S","E",["N",3],["E",3],"S",["E",2],"S","W","S","E",["S",2],"W","N",["W",3],"S",["E",2],"(!"]]},{"n":"Spinning room","k":"g","s":["N",["W",4],["N",2],"E","S",["E",3],["N",4],["E",3],"S","E",["N",2],["W",3],["N",3],["W",3],["N",3],["W",3],["N",2],"(!","W","S",["W",2],"E","S","W"],"r":[[883,3],[512,3]],"alt":[1014,[["N",6],["E",3],"S","E",["N",2],["W",3],["N",3],["W",3],["N",3],["W",3],["N",2],"(!","W","S",["W",2],"E","S","W"]]},{"n":"Secret chamber","k":"g","s":["N",["W",4],"N","W","S","W",["N",2],"E",["N",3],"E","N",["E",3],["N",3],["E",2],["S",2],"(!",["N",2],["W",2],["S",3],["W",3],"S","W",["S",3],"W",["S",2],"(!"],"r":[[512,3],[500,300]],"alt":[1014,[["N",9],"W","N",["E",2],["S",2],"(!",["N",2],["W",2],["S",3],["W",3],"S","W",["S",3],"W",["S",2],"(!"]]},{"n":"Cup","k":"g","s":["N",["W",4],"N","W","S","W",["N",2],"E",["N",3],"W",["N",2],["E",3],["N",2],"(take cup",["S",2],["W",3],["S",2],"E",["S",3],"W",["S",2],"E","N","E","N","E","S",["E",3],["N",4],["E",3],"=take the goblet","=pull harder","=stop trying to take the goblet","=take some liquid",["W",3],"S",["E",2],["S",2],"W","(hole","W",["N",2],"=shortcut to trial","S","E","S","=Drink from fiery goblet","=Yes"],"r":[[512,9]],"alt":[1014,["N",["W",4],"N","W","S","W",["N",2],"E",["N",3],"W",["N",2],["E",3],["N",2],"(take cup",["S",2],["W",3],["S",2],["E",2],"N",["E",3],["N",2],"E",["S",3],["E",3],"=take the goblet","=pull harder","=stop trying to take the goblet","=take some liquid",["W",3],"N",["E",2],["N",3],["E",2],"N","=shortcut to trial","S","E","S","=Drink from fiery goblet","=Yes"]]},{"n":"Chair","k":"g","s":["N",["W",4],["N",2],"E","S",["E",3],["N",4],["E",3],"S",["E",2],["=sit in chair",100],"=take the chair"],"r":[[747,2]],"alt":[1014,[["N",6],["E",3],"S",["E",2],["=sit in chair",100],"(yes, thats not a joke","=take the chair"]]}],"sec":[[3,"After this point, there are two sets of directions for each ending. If you still have Cursed Effigy Head, use the first set of directions for each ending. If you turned in your Cursed Effigy Head and Cursed Effigy Body to a quest to make Cursed Effigy, follow the second set of directions."]],"notes":["This maze will change based on what items are in your inventory. Obtaining Cursed Effigy Head removes four walls in the maze. If you turn in Cursed Effigy Head to a quest to build the Cursed Effigy, those walls will return. Pay attention to the directions based on if you do or don’t have Cursed Effigy Head!","You must do Effigy Head and Boulder endings first as the temple walls change and new rooms open once you find them!"],"n":"The Temple of Fate","lib":"Temple of Fate"},"9":{"e":[{"n":"2nd Exit","k":"","s":["E",["N",2],"E","N",["E",2],["N",8],["E",4],["N",6],["E",2],"N",["W",3],["N",2],"W",["S",2],["W",3]],"r":[[602,5],[1099,5]]},{"n":"First Exit","k":"","s":["E",["N",2],["E",2],"N",["E",4],"S",["E",4],"N",["E",2],["N",2],["E",4],["N",3],["E",3],["N",2],["E",3],["S",5]],"r":[[65,50],[739,1]]},{"n":"Quick Ending","k":"","s":["E",["N",2],["E",2],"N",["E",4],"S",["E",4],"N",["E",2],["N",2],["E",4],["N",3],["E",3],["N",2],["E",3],["N",12],["W",8],["S",3],["W",3],"N",["E",2],["N",4],["W",3],"N",["W",2]],"w":["If you do 10 more moves, you get slow ending (bad ending)"],"r":[[1092,1],[778,1],[781,1],[1203,1],[1316,1]]},{"n":"Scythe Exit","k":"","s":["E",["N",2],["E",2],"N",["E",4],"S",["E",4],"N",["E",2],["N",2],["E",4],["N",3],["E",3],["N",2],["E",3],["N",12],["W",6],"N",["E",5],"N","E",["N",3],["E",3],["S",5],"W",["S",7],"W",["N",7],"(Scythe",["W",9],["S",11],"W","S",["W",4],"S","W","S"],"r":[[657,3],[761,1],[810,1],[253,1]]},{"n":"Corn Pun Exit","k":"","s":["E",["N",2],["E",2],"N",["E",4],"S",["E",4],"N",["E",2],["N",2],["E",4],["N",3],["E",3],["N",2],["E",3],["N",12],["W",6],"N",["E",5],"N","E",["N",3],["E",3],["S",5],["E",2],"S",["W",2],["S",8],["E",3],["S",2],"(Recite corn pun"],"w":["Remember to get list of corn puns from Schoolhouse quiz Corny"],"r":[[379,100],[363,50],[1257,1]]},{"n":"Five Cob End","k":"","s":["E",["N",2],"E","N",["E",2],["N",8],["E",4],["N",6],["E",2],"S","(take cob","N",["W",2],["S",6],["W",4],["S",8],["E",3],"S",["E",4],"N",["E",2],["N",2],["E",4],["N",3],["E",4],"(take cob","W",["N",2],["E",3],["N",12],["W",8],["S",3],["W",3],["S",2],"E","S","W","(take cob","E","N","W",["N",2],["E",3],["N",4],["E",2],["N",2],"(take cob",["S",2],["E",5],"N","E",["N",3],["E",2],["S",3],"(take cob",["N",3],["W",2],["S",3],"W","S",["W",7],["S",6],["E",2],"S"],"r":[[962,1],[861,3]]},{"n":"Flexi Spend End","k":"","s":["E",["N",2],["E",2],"N",["E",4],"S",["E",4],"N",["E",2],["N",2],["E",4],["N",3],["E",3],["N",2],["E",3],["N",12],["W",6],"N",["E",7]],"w":["You need to finish the flexible spending quest first"],"r":[[1123,1]]}],"n":"Jill's Corn Maize II","lib":"Jill's Corn Maize 2"}};
  const TOOLKIT = 'FarmRPG Toolkit';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const NUMBERS = new Intl.NumberFormat(); // made once: toLocaleString() looks its format up on every call
  const num = (n) => NUMBERS.format(Math.round(Number(n)));
  const plural = (n, one, many = `${one}s`) => (Number(n) === 1 ? one : many);
  const countText = (n, one, many) => `${num(n)} ${plural(n, one, many)}`;
  const pctText = (p) => `${Number(Number(p).toPrecision(3))}%`;
  const oneInText = (n) => `1 in ${num(n)}`;
  const toCount = (s) => Number(String(s).replace(/[^\d]/g, '')) || 0;
  const hrefId = (a) => Number(new URLSearchParams(((a && a.getAttribute('href')) || '').split('?')[1] || '').get('id')) || 0;
  const setHtml = (el, html) => {
    if (el.frxHtml === html) return false;
    el.frxHtml = html;
    el.innerHTML = html;
    return true;
  };
  const TAG = '<span class="frx-tag">Toolkit</span>';
  const store = {
    get(key, fallback) {
      try { return JSON.parse(localStorage.getItem(`frx.${key}`)) ?? fallback; } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(`frx.${key}`, JSON.stringify(value)); } catch { /* storage blocked */ }
    },
    peek(key) {
      let raw = null;
      try { raw = localStorage.getItem(`frx.${key}`); } catch { /* storage blocked */ }
      const c = PEEKED[key];
      if (c && c.raw === raw) return c.value;
      let value = null;
      try { value = JSON.parse(raw); } catch { /* not ours */ }
      PEEKED[key] = { raw, value: value || {} };
      return PEEKED[key].value;
    },
  };
  const PEEKED = {};
  (() => {
    const RENAMED = { 'fast-travel': 'menu', explore: 'place-counts' };
    const move = (key, rename) => {
      const saved = store.get(key, null);
      if (!saved) return;
      let changed = false;
      const next = Array.isArray(saved) ? [] : {};
      for (const [k, v] of Object.entries(saved)) {
        const to = rename(Array.isArray(saved) ? v : k);
        if (to) changed = true;
        if (Array.isArray(saved)) { if (!to || !saved.includes(to)) next.push(to || v); } else if (!to) next[k] = v; else if (!(to in saved)) next[to] = v;
      }
      if (changed) store.set(key, next);
    };
    for (const [old, now] of Object.entries(RENAMED)) {
      move('features', (k) => (k === old ? now : ''));
      move('options', (k) => (k.startsWith(`${old}.`) ? now + k.slice(old.length) : ''));
      for (const key of ['folded', 'unfolded']) move(key, (k) => (k === `settings.${old}` ? `settings.${now}` : ''));
    }
  })();
  const logPush = (key, entry, max) => {
    const list = store.get(key, []);
    list.push(entry);
    store.set(key, list.slice(-max));
  };
  const PROBLEMS = { list: () => store.get('debug.problems', []) };
  function problem(e, note = '') {
    console.warn(`[${TOOLKIT}] ${note}`, e);
    logPush('debug.problems', { at: Date.now(), note, error: String((e && (e.stack || e.message)) || e).split('\n').slice(0, 4).join('\n') }, 20);
  }
  window.addEventListener('error', (e) => {
    const where = `${e.filename || ''}\n${(e.error && e.error.stack) || ''}`;
    if (/frx|FarmRPG[ %20-]*Toolkit/i.test(where)) problem(e.error || e.message, 'Uncaught error');
  });
  const ACTIVITY = { since: Date.now(), scans: 0, scanMs: 0, slowest: 0, slowestPage: '', settled: 0 };
  const PART_MS = {}; // each part of a page check: { total, max, page } (the Debug report's "Slowest parts")
  const countdown = (end) => {
    const s = Math.max(0, Math.round((end - Date.now()) / 1000));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return h ? `${h}:${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : `${m}:${String(s % 60).padStart(2, '0')}`;
  };
  const ago = (t) => {
    if (!t) return 'never';
    const m = Math.round((Date.now() - t) / 60000);
    return m < 60 ? `${m} min ago` : m < 48 * 60 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} days ago`;
  };
  const DEBUG_INFO = [];
  const debugInfo = (order, label, fn) => DEBUG_INFO.push({ order, label, fn });
  const debugLines = () => DEBUG_INFO.slice().sort((a, b) => a.order - b.order).map((d) => {
    try { return [d.label, String(d.fn())]; } catch (e) { return [d.label, `could not tell (${e.message})`]; }
  });
  const GAME_DAYS = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' });
  const dayOfHour = new Map();
  const gameDay = (t = Date.now()) => {
    const hour = Math.floor(t / 36e5);
    if (!dayOfHour.has(hour)) {
      if (dayOfHour.size > 500) dayOfHour.clear();
      dayOfHour.set(hour, GAME_DAYS.format(new Date(t)));
    }
    return dayOfHour.get(hour);
  };
  const GAME_CLOCK = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hourCycle: 'h23', hour: 'numeric', minute: 'numeric', second: 'numeric' });
  const gameClockMs = (t) => {
    const p = {};
    for (const x of GAME_CLOCK.formatToParts(new Date(t))) p[x.type] = Number(x.value);
    return ((p.hour * 60 + p.minute) * 60 + p.second) * 1000 + (t % 1000);
  };
  function gameDayStart(t = Date.now()) {
    const s = t - gameClockMs(t);
    const off = gameClockMs(s); // a day the clocks change: an hour out, one way or the other
    return s - (off > 432e5 ? off - 864e5 : off);
  }
  const nextGameDay = (t = Date.now()) => gameDayStart(gameDayStart(t) + 30 * 36e5);
  const gameWeekday = (t = Date.now()) => new Date(`${gameDay(t)}T00:00:00Z`).getUTCDay();
  function clockAfter(t, hhmm) {
    const m = /^(\d\d):(\d\d)$/.exec(hhmm || '');
    if (!m) return t;
    const d = new Date(t);
    d.setHours(Number(m[1]), Number(m[2]), 0, 0);
    if (d.getTime() < t) d.setDate(d.getDate() + 1);
    return d.getTime();
  }
  function addCss(css) {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
  }
  let scanning = false;
  const AWAY = ':not(.page-on-left):not(.page-from-center-to-left):not(.page-from-center-to-right)';
  const PAGES = document.getElementsByClassName('page');
  const isAway = (p) => ['page-on-left', 'page-from-center-to-left', 'page-from-center-to-right'].some((c) => p.classList.contains(c));
  const pages = (name) => [...PAGES].filter((p) => p.dataset.page === name && !(scanning && isAway(p)));
  const onScreen = (page) => !!page && page.isConnected && !page.classList.contains('page-on-left');
  const newest = (name) => [...PAGES].filter((p) => p.dataset.page === name && !p.classList.contains('page-on-left')).pop();
  const screenPage = () => {
    const list = [...document.querySelectorAll('.view-main .page')];
    return list.find((p) => p.classList.contains('page-on-center')) || list.filter((p) => !p.classList.contains('page-on-left')).pop();
  };
  const sameAsLast = (page, key, sig = '') => {
    const now = `${page.frxTouch || 0}|${sig}`;
    const seen = page.frxSame || (page.frxSame = {});
    if (seen[key] === now) return true;
    seen[key] = now;
    return false;
  };
  function tellAll(list, ...args) {
    const was = scanning;
    scanning = false;
    try { for (const fn of list) { try { fn(...args); } catch (e) { problem(e); } } } finally { scanning = was; }
  }
  const titleBlock = (page, re) => [...page.querySelectorAll('.content-block-title')].find((t) => re.test(t.textContent));
  const OWN_BLOCKS = ['frx-ic-card', 'frx-ic-title', 'frx-card', 'frx-tk-intro', 'frx-tk-entry'];
  const isOurs = (el) => (el.classList[0] || '').startsWith('frx-') || OWN_BLOCKS.some((c) => el.classList.contains(c));
  function underTitle(title, sel = '*') {
    for (let el = title && title.nextElementSibling; el; el = el.nextElementSibling) {
      if (isOurs(el)) continue;
      if (el.classList.contains('content-block-title')) return null;
      if (el.matches(sel)) return el;
      const inner = el.classList.contains('card') && sel !== '*' ? el.querySelector(sel) : null;
      if (inner) return inner;
    }
    return null;
  }
  const navbarOf = (page) => page.f7RelatedNavbar || (page.f7PageData && page.f7PageData.navbarInnerContainer);
  const pageShown = (page) => !!page && page.classList.contains('page-on-center');
  const barMoving = (nav) => {
    const c = nav && nav.querySelector('.center');
    const t = c ? getComputedStyle(c).transform : 'none';
    return t !== 'none' && Math.abs(new DOMMatrix(t).e) > 1;
  };
  const pageUrl = (page) => (page && page.f7PageData && page.f7PageData.url) || '';
  const pageQuery = (page) => ({ ...Object.fromEntries(new URLSearchParams(pageUrl(page).split('?')[1] || '')),
    ...((page && page.f7PageData && page.f7PageData.query) || {}) });
  function pageTitle(page) {
    const center = navbarOf(page) && navbarOf(page).querySelector('.center');
    return center ? center.textContent.replace(/ /g, ' ').trim() : '';
  }
  const ITEM_BY_NAME = {};
  for (const [id, it] of Object.entries(ITEMS)) ITEM_BY_NAME[it[0]] = Number(id);
  const itemImg = (p) => (!p || /^(\/|https?:)/.test(p) ? p : `/img/items/${p}`);
  const item = (id) => (ITEMS[id] ? { id: Number(id), name: ITEMS[id][0], img: itemImg(ITEMS[id][1]) } : null);
  const itemName = (id) => (item(id) ? item(id).name : `Item ${id}`);
  function itemPic(id, cls = 'frx-icon') {
    const it = item(id);
    return it && it.img ? `<img class="${cls}" src="${esc(it.img)}" alt="${esc(it.name)}" title="${esc(it.name)}">` : `<span class="frx-text">${esc(itemName(id))}</span>`;
  }
  function itemIcon(id, cls = 'frx-icon') {
    const it = item(id);
    if (!it) return `<span class="frx-text">Item ${esc(id)}</span>`;
    if (!it.img) return `<a href="item.php?id=${it.id}" class="frx-text" title="${esc(it.name)}">${esc(it.name)}</a>`;
    return `<a href="item.php?id=${it.id}" title="${esc(it.name)}"><img class="${cls}" src="${esc(it.img)}" alt="${esc(it.name)}"></a>`;
  }
  const itemLink = (id, html) => `<a class="frx-link" href="item.php?id=${Number(id)}">${html || esc(itemName(id))}</a>`;
  const chipHtml = (img, text, cls = '', href = '') => (href
    ? `<a href="${esc(href)}" class="frx-chip ${cls}">${img ? `<img src="${esc(img)}" alt="">` : ''}${text}</a>`
    : `<span class="frx-chip ${cls}">${img ? `<img src="${esc(img)}" alt="">` : ''}${text}</span>`);
  const itemChip = (id, text, cls = '') => chipHtml(item(id) ? item(id).img : '', text, cls, id ? `item.php?id=${Number(id)}` : '');
  const goldChip = (text) => chipHtml('/img/items/5gold.png', text, '', ITEM_BY_NAME.Gold ? `item.php?id=${ITEM_BY_NAME.Gold}` : '');
  function faceSelect(select, isMax = false) {
    let f = select.frxFace && select.frxFace.isConnected ? select.frxFace : null;
    const strays = [...select.parentElement.querySelectorAll(':scope > .frx-face')].filter((x) => x !== f && (!x.frxFor || x.frxFor === select));
    if (!f && strays.length) f = strays.shift();
    strays.forEach((x) => x.remove());
    if (!f) {
      const cs = getComputedStyle(select);
      if (!select.style.getPropertyValue('--frx-face')) select.style.setProperty('--frx-face', cs.color);
      f = document.createElement('span');
      f.className = 'frx-face';
      Object.assign(f.style, { font: select.dataset.frxFont || cs.font, paddingLeft: cs.paddingLeft, paddingRight: cs.paddingRight,
        textAlign: cs.textAlign, color: select.style.getPropertyValue('--frx-face') });
      if (getComputedStyle(select.parentElement).position === 'static') select.parentElement.style.position = 'relative';
      select.after(f);
      select.classList.add('frx-faced');
    }
    select.frxFace = f;
    f.frxFor = select;
    Object.assign(f.style, { left: `${select.offsetLeft}px`, top: `${select.offsetTop}px`, width: `${select.offsetWidth}px`,
      height: `${select.offsetHeight}px`, lineHeight: `${select.offsetHeight}px` });
    const o = select.options[select.selectedIndex];
    const text = o ? (o.dataset.frxText ?? o.textContent) : '';
    if (f.textContent !== text) f.textContent = text;
    f.classList.toggle('is-max', isMax);
  }
  function unfaceSelect(select) {
    select.classList.remove('frx-faced');
    select.parentElement.querySelectorAll(':scope > .frx-face').forEach((x) => { if (!x.frxFor || x.frxFor === select) x.remove(); });
    select.frxFace = null;
  }
  const andList = (a, word = 'and') => (a.length > 1 ? `${a.slice(0, -1).join(', ')} ${word} ${a[a.length - 1]}` : a[0] || '');
  const sharedWords = (names) => (names[0] || '').split(' ').filter((w) => names.every((n) => n.split(' ').includes(w))).join(' ');
  const amountText = (a, b) => (a === b ? num(a) : `${num(a)}–${num(b)}`);
  const GOLD_IMG = '/img/items/5gold.png';
  function containerInside(id, max = 12) {
    const c = CONTAINERS[id];
    if (!c && CONTAINER_TEXT[id]) return `${esc(CONTAINER_TEXT[id][0])} <a class="frx-link" href="${esc(libraryHref(CONTAINER_TEXT[id][1]))}">Library</a>`;
    if (!c || !c[3].length) return '';
    const [gold, grab, , rows] = c;
    const chips = gold ? [goldChip(`${num(gold)} Gold`)] : [];
    for (const [iid, a, b] of rows.slice(0, max)) chips.push(itemChip(iid, `${amountText(a, b)} ${esc(itemName(iid))}`));
    const more = rows.length > max ? ` ${itemLink(id, `and ${num(rows.length - max)} more`)}` : '';
    return `<span class="frx-lead">${grab && rows.length > 1 ? 'One of:' : 'Inside:'}</span> ${chips.join('')}${more}`;
  }
  function containerWorth(id, prices) {
    const c = CONTAINERS[id];
    if (!c || c[1] || !c[3].length) return null;
    const rows = c[3].map(([iid, a, b]) => ({ id: iid, name: itemName(iid), a, b,
      each: prices[iid] || null, total: prices[iid] ? prices[iid] * (a + b) / 2 : null }));
    const priced = rows.filter((r) => r.each);
    return { items: Math.round(priced.reduce((s, r) => s + r.total, 0)), gold: c[0], priced: priced.length,
      unpriced: rows.filter((r) => !r.each).map((r) => r.name), rows };
  }
  const SILVER_WORTH_NAMING = 250e6;
  function otherPrices(iid, amount = 1) {
    const list = Object.values(shopStock).filter((s) => !s.closed && s.prices && s.prices[iid] && s.prices[iid][1] !== 'Gold')
      .map((s) => [s.prices[iid][0], s.prices[iid][1], s.name]);
    if (!list.some((p) => p[1] === 'Silver') && BUY_SILVER[iid]) list.push([BUY_SILVER[iid], 'Silver', 'Country Store']);
    const camp = campWeeks(iid).pop();
    if (camp && !list.some((p) => p[2] === 'Borgen\'s Camp')) list.push([camp[1], 'Ancient Coins', `Borgen's Camp (last sold ${dayText(camp[0])})`]);
    const ac = ITEM_BY_NAME['Ancient Coin'];
    const acGold = fleaPricesNow().p[ac] || FLEA_GOLD[ac] || 0;
    return list.filter(([each, cur]) => cur !== 'Silver' || each * amount >= SILVER_WORTH_NAMING)
      .map(([each, cur, shop]) => `${num(each)} ${cur} each at ${shop}${cur === 'Ancient Coins' && acGold ? ` (about ${num(each * acGold)} Gold)` : ''}`).join('; ');
  }
  const tipList = (lines) => lines.map((l) => `• ${l}`).join('\n');
  const worthTip = (rows) => tipList(rows.map((r) => {
    const other = otherPrices(r.id, (r.a + r.b) / 2);
    const gold = r.each ? `${num(Math.round(r.total))} Gold (${num(r.each)} each)` : '';
    const prices = [gold, other].filter(Boolean).join('; ');
    return `${amountText(r.a, r.b)} ${r.name}${prices ? `: ${prices}` : ''}`;
  }));
  const tipSpan = (text, tip) => `<span class="frx-tip" title="${esc(tip)}">${text}</span>`;
  function worthText(w, who) {
    const priced = w.rows.filter((r) => r.each);
    const rest = w.rows.filter((r) => !r.each);
    if (!priced.length) return `doesn't sell ${tipSpan(rest.length === 1 ? 'the 1 thing inside' : `any of the ${num(rest.length)} things inside`, worthTip(rest))}`;
    const n = rest.length;
    const others = n ? ` (it doesn't sell ${tipSpan(`the other ${n === 1 ? 'one' : num(n)}`, worthTip(rest))})` : '';
    return `about <b>${num(w.items)} Gold</b> for the ${tipSpan(countText(priced.length, 'thing'), worthTip(priced))} ${who} sells${others}`
      + `${w.gold ? `, plus the ${num(w.gold)} Gold inside` : ''}`;
  }
  try { localStorage.removeItem('frx.flea.prices'); } catch { /* storage blocked */ }
  function fleaPricesNow() {
    const s = shopStock['flea.php'];
    if (!s || !s.prices) return { at: 0, p: {} };
    return { at: s.at, p: Object.fromEntries(Object.entries(s.prices).filter(([, v]) => v[1] === 'Gold').map(([k, v]) => [k, v[0]])) };
  }
  const NOT_SHOPS = new Set(['locksmith', 'item', 'mailbox']);
  const rowItemId = (li) => Number((li.querySelector('input.qty[data-id]') || { dataset: {} }).dataset.id)
    || hrefId(li.querySelector('a[href*="item.php?id="]'));
  const rowName = (li) => ((li && li.querySelector('.item-title strong')) || { textContent: '' }).textContent.trim();
  const rowText = (li) => {
    const walker = document.createTreeWalker(li, NodeFilter.SHOW_TEXT);
    let text = '';
    while (walker.nextNode()) if (!walker.currentNode.parentElement.closest('.frx-row-line, .frx-new')) text += walker.currentNode.nodeValue;
    return text.replace(/\s+/g, ' ');
  };
  function shopRows(page) {
    if (!sameAsLast(page, 'shopRows') || !page.frxShopRows) page.frxShopRows = findShopRows(page);
    return page.frxShopRows;
  }
  function findShopRows(page) {
    if (NOT_SHOPS.has(page.dataset.page) || !page.querySelector('li [class*="buybtn"], li strong[data-inv]')) return [];
    return [...page.querySelectorAll('li input.qty[data-price]')].map((q) => q.closest('li'))
      .map((li) => [li, rowItemId(li)]).filter((r) => r[1]);
  }
  const openShops = () => [...PAGES].filter((p) => p.dataset.page).map((p) => [p, shopRows(p)]).filter(([, rows]) => rows.length);
  function markShopRow(li, id, { count = false, about = false, perTry = true } = {}) {
    const amount = parseInt((li.querySelector('input.qty') || {}).value, 10) || 0;
    rowLine(li, 'frx-shop-info', [count ? countHtml(id, amount) : '', about ? alsoFromHtml(id, perTry) : ''].filter(Boolean).join(SEP), ROW_FIRST);
    rowLine(li, 'frx-shop-use', about ? useHtml(id) : '');
  }
  const ROW_FIRST = 0;
  function rowLine(li, cls, html, rank = 5) {
    let el = li.querySelector(`.${cls.trim().split(/\s+/).join('.')}`);
    if (!html) { if (el) el.remove(); return null; }
    if (!el) {
      const at = li.querySelector('.item-title');
      if (!at) return null;
      el = document.createElement('div');
      el.className = `frx-row-line ${cls}`;
      el.dataset.frxRank = rank;
      const mine = [...at.querySelectorAll('.frx-row-line')];
      const later = mine.find((m) => Number(m.dataset.frxRank) > rank);
      const strong = at.querySelector('strong');
      const afterName = strong && strong.nextElementSibling && strong.nextElementSibling.classList.contains('frx-new') ? strong.nextElementSibling : strong;
      const br = afterName && afterName.nextElementSibling && afterName.nextElementSibling.tagName === 'BR' ? afterName.nextElementSibling : null;
      if (later) later.before(el); else if (mine.length) mine[mine.length - 1].after(el); else if (br) br.after(el); else at.appendChild(el);
    }
    setHtml(el, html);
    return el;
  }
  function placeHtml(scope, cls, anchor, where, html, tag = 'div', keep = false) {
    let el = scope && scope.querySelector(`.${cls.trim().split(/\s+/)[0]}`);
    if (!anchor || (!html && !keep)) { if (el) el.remove(); return null; }
    if (!el) {
      el = document.createElement(tag);
      el.className = cls;
      if (where === 'before') anchor.before(el);
      else if (where === 'after') anchor.after(el);
      else if (where === 'prepend') anchor.prepend(el);
      else anchor.append(el);
    }
    setHtml(el, html);
    return el;
  }
  function placeBeside(scope, cls, control, row, html) {
    const first = cls.trim().split(/\s+/)[0];
    const parent = control.parentElement;
    const left = control.offsetLeft + control.offsetWidth + 14;
    const room = parent.clientWidth - left - 10;
    const wide = !isPhone() && room >= 200;
    let el = scope.querySelector(`.${first}`);
    if (el && (el.dataset.frxMode === 'wide') !== wide) { el.remove(); el = null; }
    el = placeHtml(scope, `${cls} frx-beside`, wide ? control : row, 'after', html);
    if (!el) return null;
    el.dataset.frxMode = wide ? 'wide' : 'card';
    el.classList.toggle('frx-beside-wide', wide);
    if (!wide) { el.style.cssText = ''; return el; }
    if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';
    Object.assign(el.style, { left: `${left}px`, width: `${Math.min(room, 520)}px`,
      top: `${control.offsetTop + control.offsetHeight / 2}px` });
    if (el.offsetHeight > control.offsetHeight + 36) {
      el.remove();
      el = placeHtml(scope, `${cls} frx-beside`, row, 'after', html);
      el.dataset.frxMode = 'card';
      el.classList.remove('frx-beside-wide');
      el.style.cssText = '';
    }
    return el;
  }
  const noteAt = (scope, cls, anchor, where, html) => {
    const el = placeHtml(scope, `${cls} frx-note`, anchor, where, html && `${TAG} ${html}`);
    if (el && el.querySelector && el.querySelector('[data-frx-fold-box]')) applyFolds(el); // a foldNote inside
    return el;
  };
  const foldNote = (key, lead, rest) => (isPhone()
    ? `<span data-frx-fold-box="${esc(key)}" data-frx-fold-phone><span data-frx-fold="${esc(key)}">${lead}</span><span class="frx-fold-body">${rest}</span></span>`
    : `${lead}${rest}`);
  const nameTag = (host, cls, html, where = 'append') => placeHtml(where === 'append' ? host : host.parentElement, cls, host, where, html, 'span');
  const STOCK_V = 2; // items: every row on sale, not only those you could buy
  let shopStock = store.get('shop.stock', {});
  debugInfo(150, 'Shop stock seen', () => (Object.keys(shopStock).length
    ? Object.entries(shopStock).map(([k, s]) => `${k} ${ago(s.at)}${s.closed ? ' (closed)' : ''}`).join(', ') : 'none'));
  {
    const old = store.get('goals.shops', null);
    if (old) {
      const NAMES = { tent: 'Borgen\'s Camp', bmerc: 'Borgen Mercantile', flea: 'Flea Market' };
      for (const [k, s] of Object.entries(old)) {
        const url = `${k}.php`;
        if (!shopStock[url] && s && Array.isArray(s.ids)) {
          shopStock[url] = { name: NAMES[k] || k, at: s.at, ids: s.ids.filter((id) => CONTAINERS[id]), prices: {}, items: s.ids };
        }
      }
      store.set('shop.stock', shopStock);
      try { localStorage.removeItem('frx.goals.shops'); } catch { /* storage blocked */ }
    }
  }
  function rowPrice(li, fallback = '') {
    const qty = li.querySelector('input.qty[data-price]');
    const each = qty && Number(qty.dataset.price);
    const after = li.querySelector('.item-after');
    const cur = (after && (after.textContent.trim().match(/\d[\d,]*\s+([A-Za-z][A-Za-z ']*?)s?$/) || [])[1]) || fallback;
    const name = { Buck: 'Borgen Bucks', 'Borgen Buck': 'Borgen Bucks', AC: 'Ancient Coins', 'Ancient Coin': 'Ancient Coins' }[cur] || cur;
    return each && cur ? [each, name] : null;
  }
  function noteShopStock(page) {
    if (page.dataset.page === 'town') {
      const base = (u) => u.split('?')[0];
      const open = new Set([...page.querySelectorAll('a[href]')].map((a) => base(a.getAttribute('href'))));
      if (!open.size) return;
      const next = { ...shopStock };
      let changed = false;
      for (const [u, s] of Object.entries(shopStock)) {
        const closed = !open.has(base(u));
        if (!!s.closed === closed) continue;
        next[u] = { ...s, closed };
        if (!closed) delete next[u].closed;
        changed = true;
      }
      if (changed) { shopStock = next; store.set('shop.stock', shopStock); }
      return;
    }
    const url = pageUrl(page);
    const name = pageTitle(page);
    if (!url || !name) return;
    const rows = shopRows(page);
    for (const strong of page.querySelectorAll('li .item-title strong[data-inv]')) {
      const id = rowItemId(strong.closest('li'));
      if (id) setCount(String(id), Number(strong.dataset.inv));
    }
    const ids = rows.map((r) => r[1]).filter((id) => CONTAINERS[id]);
    const prices = {};
    const priced = [...page.querySelectorAll('li input.qty[data-id]')].map((q) => [q, rowPrice(q.closest('li'))]);
    const curs = priced.map((r) => r[1] && r[1][1]).filter(Boolean);
    const usual = curs.sort((a, b) => curs.filter((c) => c === b).length - curs.filter((c) => c === a).length)[0] || '';
    for (const [q, p] of priced) {
      const price = p || rowPrice(q.closest('li'), usual);
      if (price) prices[Number(q.dataset.id)] = price;
    }
    if (url === 'tent.php' && Object.keys(prices).length) noteCampWeek(prices);
    const old = shopStock[url];
    if (!rows.length && !old) return;
    if (!(old && old.v === STOCK_V && !old.closed && old.name === name &&JSON.stringify([old.ids, old.prices]) === JSON.stringify([ids, prices]) && Date.now() - old.at < 36e5)) {
      const items = rows.map((r) => r[1]);
      const set = (list) => [...list].sort((a, b) => a - b).join();
      const before = !old || !old.items || old.v !== STOCK_V ? {} : set(old.items) !== set(items) ? { was: old.items, wasAt: old.at } : old.was ? { was: old.was, wasAt: old.wasAt } : {};
      shopStock = { ...shopStock, [url]: { v: STOCK_V, name, at: Date.now(), ids, prices, items, ...before } };
      if (!rows.length) delete shopStock[url];
      store.set('shop.stock', shopStock);
    }
    markNewRows(url, rows);
  }
  function markNewRows(url, rows) {
    const s = shopStock[url];
    const was = s && s.was ? new Set(s.was) : null;
    for (const [li, id] of rows) {
      const tag = li.querySelector('.frx-new');
      if (!was || was.has(id)) { if (tag) tag.remove(); continue; }
      const strong = li.querySelector('.item-title strong');
      if (!tag && strong) strong.insertAdjacentHTML('afterend', `<span class="frx-tk-tag frx-new" title="${esc(`On sale now, and wasn't when you last looked (${when(s.wasAt)})`)}">New</span>`);
    }
  }
  let campSeen = store.get('borgen.weeks', {});
  function noteCampWeek(prices) {
    const day = gameDay();
    const week = {};
    for (const [id, p] of Object.entries(prices)) if (p[1] === 'Ancient Coins') week[id] = p[0];
    if (!Object.keys(week).length || JSON.stringify(campSeen[day]) === JSON.stringify(week)) return;
    campSeen = { ...campSeen, [day]: week };
    store.set('borgen.weeks', campSeen);
  }
  function campWeeks(id) {
    const days = new Map(BORGEN[id] || []);
    for (const [day, week] of Object.entries(campSeen)) if (week[id]) days.set(day, week[id]);
    return [...days].sort((a, b) => (a[0] < b[0] ? -1 : 1));
  }
  const dayText = (day) => new Date(`${day}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const clockText = (t, secs = false) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', ...(secs ? { second: '2-digit' } : {}) });
  const when = (t) => new Date(t).toLocaleString([], { ...(Date.now() - t < 6 * 864e5 ? { weekday: 'short' } : { month: 'short', day: 'numeric' }), hour: 'numeric', minute: '2-digit' });
  const dateText = (t) => new Date(t).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
  const stampText = (t) => new Date(t).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', second: '2-digit' });
  function noteListCounts(page) {
    for (const o of page.querySelectorAll('select option[data-name][data-amt]')) {
      const id = ITEM_BY_NAME[o.dataset.name];
      const n = Number(o.dataset.amt);
      if (id && Number.isFinite(n) && (o.dataset.frxText ?? o.textContent).includes(`(${o.dataset.amt})`)) setCount(String(id), n);
    }
  }
  const NBSP = ' '; // a no-break space: spaces an option keeps (plain ones run together)
  const HAIR = ' '; // a hair space: about a quarter of a no-break space, for the last fraction
  const LIST_FONT = (() => {
    const ua = navigator.userAgent;
    if (!/Firefox\//.test(ua)) return null;
    if (/Windows/.test(ua)) return '"MS Shell Dlg 2", Tahoma, sans-serif';
    return /Mac OS X/.test(ua) ? '-apple-system, BlinkMacSystemFont, sans-serif' : 'sans-serif';
  })();
  const listWidths = new Map();
  let listRuler = null;
  function listTextWidth(text) {
    if (listWidths.has(text)) return listWidths.get(text);
    if (!listRuler) {
      listRuler = document.createElement('span');
      listRuler.className = 'frx-list-ruler';
      listRuler.style.font = `100px ${LIST_FONT}`;
      document.body.appendChild(listRuler);
    }
    listRuler.textContent = text;
    const w = listRuler.getBoundingClientRect().width;
    listWidths.set(text, w);
    return w;
  }
  function padCell(text, width, right) {
    if (!LIST_FONT) return right ? text.padStart(width) : text.padEnd(width);
    const t = text.replace(/ /g, NBSP);
    let gap = width - listTextWidth(t);
    const n = Math.max(0, Math.floor(gap / listTextWidth(NBSP)));
    gap -= n * listTextWidth(NBSP);
    const fill = NBSP.repeat(n) + HAIR.repeat(Math.max(0, Math.round(gap / listTextWidth(HAIR))));
    return right ? fill + t : t + fill;
  }
  function lineUpOptions(select, rows, cols) {
    if (select.dataset.frxFont === undefined) select.dataset.frxFont = getComputedStyle(select).font;
    const pad = !noHover() && rows.length > 0;
    const size = (s) => (LIST_FONT ? listTextWidth(s.replace(/ /g, NBSP)) : s.length);
    const used = cols.map((c, i) => rows.some((r) => r.cells[i]));
    const widths = cols.map((c, i) => Math.max(0, ...rows.map((r) => size(r.cells[i] || ''))));
    for (const r of rows) {
      let text = '';
      cols.forEach((c, i) => {
        if (!used[i]) return;
        const cell = r.cells[i] || '';
        if (!pad && !cell) return;
        if (text) text += c.sep ?? ' | ';
        text += pad ? padCell(cell, widths[i], c.right) : cell;
      });
      if (pad) text = text.replace(/ /g, NBSP);
      if (r.o.textContent !== text) r.o.textContent = text;
    }
    select.classList.toggle('frx-list-cols', pad && !LIST_FONT);
  }
  const pop = document.createElement('div');
  const popText = document.createTextNode('');
  pop.className = 'frx-pop';
  pop.style.display = 'none';
  pop.append(popText);
  document.body.append(pop);
  let popFrom = null;
  function hidePop() {
    if (popFrom && popFrom.dataset.frxTitle !== undefined) { popFrom.title = popFrom.dataset.frxTitle; delete popFrom.dataset.frxTitle; }
    popFrom = null;
    pop.style.display = 'none';
  }
  let lastTouch = 0;
  document.addEventListener('touchstart', () => { lastTouch = Date.now(); }, { capture: true, passive: true });
  document.addEventListener('mouseover', (e) => {
    if (Date.now() - lastTouch < 1500 || (e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents)) return;
    if (popFrom && !popFrom.isConnected) hidePop();
    const t = e.target.closest && e.target.closest('[title]');
    if (!t || t === popFrom || !t.title || !t.closest('[class*="frx-"]')) return;
    hidePop();
    popFrom = t;
    t.dataset.frxTitle = t.title;
    t.removeAttribute('title');
    popText.data = t.dataset.frxTitle;
    pop.style.display = 'block';
    const r = t.getBoundingClientRect();
    const w = pop.offsetWidth;
    const h = pop.offsetHeight;
    pop.style.left = `${leftInWindow(r.left, w)}px`;
    pop.style.top = `${r.bottom + 6 + h > innerHeight ? Math.max(8, r.top - h - 6) : r.bottom + 6}px`;
  });
  document.addEventListener('mouseout', (e) => { if (popFrom && !popFrom.contains(e.relatedTarget)) hidePop(); });
  document.addEventListener('scroll', hidePop, true);
  const PHONE_W = 560;
  const isPhone = () => innerWidth <= PHONE_W;
  const SEP = ' · ';
  const leftInWindow = (left, width) => Math.max(8, Math.min(left, innerWidth - width - 8));
  const isAppWindow = () => matchMedia('(display-mode: minimal-ui), (display-mode: standalone)').matches;
  debugInfo(5, 'Phone width (core isPhone)', () => `${isPhone() ? 'phone' : 'wider than a phone'}: page ${innerWidth} px (a phone is ${PHONE_W} px or less)`);
  let runningFeature = null;
  const ownFn = (fn) => { const f = runningFeature; return f ? (...a) => (featureOn(f) ? fn(...a) : undefined) : fn; };
  const windowListeners = [];
  let windowQueued = false;
  const onWindowChange = (fn) => windowListeners.push(ownFn(fn));
  window.addEventListener('resize', () => {
    if (windowQueued) return;
    windowQueued = true;
    requestAnimationFrame(() => {
      windowQueued = false;
      for (const fn of windowListeners) { try { fn(); } catch (err) { problem(err, 'Following the window failed'); } }
    });
  });
  const selectListeners = [];
  const onGameSelect = (selector, fn) => selectListeners.push({ selector, fn: ownFn(fn) });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (!t || !t.matches || t.tagName !== 'SELECT') return;
    for (const l of selectListeners) {
      if (!t.matches(l.selector)) continue;
      try { l.fn(t, t.closest('.page')); } catch (err) { problem(err, 'Following a drop-down failed'); }
    }
  }, true);
  const amountListeners = [];
  const onAmountChange = (fn) => amountListeners.push(ownFn(fn));
  const amountEvent = (e) => {
    const t = e.target;
    if (!t || !t.closest || (e.type !== 'click' && !t.matches('input'))) return;
    const li = t.closest('li');
    if (!li) return;
    for (const fn of amountListeners) { try { fn(e, li); } catch (err) { problem(err, 'Following an amount failed'); } }
    queueFit(); // a line that grew with the amount ("+392,700 for 1,190 → Lv 50") may need to wrap on a phone
  };
  ['click', 'input', 'change'].forEach((type) => document.addEventListener(type, amountEvent, true));
  const tapListeners = [];
  const onTapped = (selector, fn) => tapListeners.push({ selector, fn: ownFn(fn) });
  document.addEventListener('click', (e) => {
    if (!e.target.closest) return;
    for (const l of tapListeners) {
      const el = e.target.closest(l.selector);
      if (!el) continue;
      e.preventDefault();
      e.stopPropagation();
      try { l.fn(el, e); } catch (err) { problem(err, 'A Toolkit button failed'); }
      return;
    }
  }, true);
  const HOLD_WAIT = 400; // ms before a press counts as held
  const HOLD_EVERY = 90;
  const holdBy = (n) => (n < 10 ? 1 : n < 25 ? 5 : n < 45 ? 25 : 100);
  let holdRule = () => false;
  const holdToCountWhen = (fn) => { holdRule = ownFn(fn); };
  let holding = null; // { btn, n, timer } while a button is held
  let holdEnd = { btn: null, at: 0 }; // the click that ends a hold does nothing
  let holdStepping = false;
  function holdStep(btn, by) {
    const page = btn.closest('.page');
    const boxes = page ? [...page.querySelectorAll('input')].filter((i) => new RegExp(`(^|\\s)[a-z]*qty${btn.dataset.id}(\\s|$)`).test(i.className)) : [];
    if (!btn.dataset.id || !boxes.length || btn.disabled) return false;
    const now = parseInt(boxes[0].value, 10) || 0;
    const up = btn.classList.contains('pqty');
    const maxBtn = btn.parentElement.querySelector('[class*="max"][data-max]');
    const most = Number(btn.dataset.max ?? (maxBtn ? maxBtn.dataset.max : Infinity));
    const next = up ? Math.min(Number.isFinite(most) ? most : Infinity, now + by) : Math.max(1, now - by);
    if (up ? next <= now : next >= now) return false; // at the end
    boxes.forEach((b) => { b.value = up ? next - 1 : next + 1; });
    holdStepping = true;
    try { btn.click(); } finally { holdStepping = false; }
    return true;
  }
  function holdStop() {
    if (!holding) return;
    clearTimeout(holding.timer);
    if (holding.n) holdEnd = { btn: holding.btn, at: Date.now() };
    holding = null;
  }
  document.addEventListener('pointerdown', (e) => {
    holdStop();
    holdEnd.btn = null; // a new press: its click counts
    const btn = e.isTrusted && e.button === 0 && e.target.closest && e.target.closest('button.pqty, button.mqty');
    if (!btn || !holdRule()) return;
    const go = () => {
      if (!holding || !btn.isConnected || !holdStep(btn, holdBy(holding.n))) { if (holding) holding.n = holding.n || 1; holdStop(); return; }
      holding.n += 1;
      holding.timer = setTimeout(go, HOLD_EVERY);
    };
    holding = { btn, n: 0, timer: setTimeout(go, HOLD_WAIT) };
  }, true);
  ['pointerup', 'pointercancel'].forEach((t) => window.addEventListener(t, holdStop, true));
  window.addEventListener('blur', (e) => { if (e.target === window) holdStop(); }); // (not when a button loses focus)
  window.addEventListener('contextmenu', (e) => { if (holding && holding.btn.contains(e.target)) e.preventDefault(); }, true); // a phone's long-press menu
  window.addEventListener('click', (e) => {
    if (holdStepping || !holdEnd.btn || Date.now() - holdEnd.at > 700 || !holdEnd.btn.contains(e.target)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);
  const CHIPCOLS_GAP = 7; // px between rows of chips (Brad, 2026-12-08: 3 was "a little too tight")
  function chipColumnsAll(lines) {
    const out = new Map(lines.map((l) => [l, false]));
    lines.forEach(chipColumns.undo);
    if (isPhone()) return out;
    const jobs = [];
    for (const line of lines) {
      const chips = [...line.querySelectorAll(':scope > .frx-chip')];
      if (chips.length < 3 || line.querySelector('br') || !line.offsetWidth) continue;
      jobs.push({ line, chips });
    }
    jobs.forEach((j) => j.line.classList.remove('is-compact')); // names shown: the columns make room for them
    for (const j of jobs) {
      const { line, chips } = j;
      j.L = line.getBoundingClientRect();
      j.game = line.nextElementSibling; // the game's own lines after the Toolkit's (description, -/+ box)
      const gameRight = Math.max(...(j.game ? [...j.game.getClientRects()] : []).map((r) => r.right));
      j.first = chips[0].getBoundingClientRect(); // before any chip moves; its left is where the lead-in ends
      j.topIn = j.first.top - j.L.top;
      j.from = Math.max(j.first.left - 6, gameRight) + 12;
      j.rowH = chips[0].offsetHeight + CHIPCOLS_GAP; // a row, with the room between rows (.frx-chipcols's gap)
    }
    for (const j of jobs) {
      const box = document.createElement('div');
      box.className = 'frx-chipcols';
      box.append(...j.chips);
      j.line.classList.add('frx-has-cols');
      j.line.append(box);
      box.style.left = `${j.from - j.L.left}px`;
      box.style.top = `${j.topIn}px`; // from the line's own box
      j.box = box;
    }
    for (const j of jobs) {
      const now = j.line.getBoundingClientRect();
      const inner = j.line.closest('.item-inner') || j.line.parentElement;
      const side = inner.querySelector('.item-after');
      j.end = side && side.offsetWidth ? side.getBoundingClientRect().left - 12 : inner.getBoundingClientRect().right - 4;
      j.bottom = Math.max(now.bottom, ...(j.game ? [...j.game.getClientRects()] : []).map((r) => r.bottom));
      j.rows = Math.max(1, Math.min(j.box.children.length, Math.round((j.bottom - (now.top + j.topIn)) / j.rowH)));
    }
    jobs.forEach((j) => { j.box.style.gridTemplateRows = `repeat(${j.rows}, auto)`; });
    jobs.forEach((j) => { j.fit = j.box.offsetWidth <= j.end - j.from; });
    const done = jobs.filter((j) => j.fit && j.line.dataset.frxColsOpen !== '1');
    done.forEach((j) => { j.grow = chipColumns.grower(j.line); j.past = j.box.getBoundingClientRect().bottom - (j.grow ? j.grow.getBoundingClientRect().bottom : j.bottom) + 6; j.pad = j.grow && parseFloat(getComputedStyle(j.grow).paddingBottom || 0); });
    done.forEach((j) => { if (j.grow && j.past > 0) j.grow.style.paddingBottom = `${Math.ceil(j.past + j.pad)}px`; out.set(j.line, true); });
    for (const j of jobs.filter((x) => !done.includes(x))) out.set(j.line, chipColumnsFinish(j));
    return out;
  }
  function chipColumns(line) { return chipColumnsAll([line]).get(line); }
  function chipColumnsFinish(j) {
    const { line, box, from, end, bottom } = j;
    let { rows } = j;
    const n = box.children.length;
    const fits = () => box.offsetWidth <= end - from;
    for (let extra = 0; !fits() && extra < 2 && rows < n; extra++) box.style.gridTemplateRows = `repeat(${++rows}, auto)`;
    const more = document.createElement('a');
    more.href = 'javascript:;';
    more.className = 'frx-chip frx-act frx-chipcols-more';
    more.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      line.dataset.frxColsOpen = line.dataset.frxColsOpen === '1' ? '' : '1';
      keepScroll(() => chipColumns(line));
    });
    if (!fits() && line.dataset.frxColsOpen !== '1') {
      const all = [...box.children];
      box.append(more);
      let shown = all.length;
      while (shown > 1 && !fits()) {
        all[--shown].hidden = true;
        more.textContent = `+ ${n - shown} more`;
      }
    } else if (!fits()) {
      more.textContent = 'Show fewer';
      box.append(more);
      while (!fits() && rows < n + 1) box.style.gridTemplateRows = `repeat(${++rows}, auto)`;
    }
    if (!fits()) { chipColumns.undo(line); return false; } // not even one column fits
    const grow = chipColumns.grower(line);
    const past = box.getBoundingClientRect().bottom - (grow ? grow.getBoundingClientRect().bottom : bottom) + 6;
    if (grow && past > 0) grow.style.paddingBottom = `${Math.ceil(past + parseFloat(getComputedStyle(grow).paddingBottom || 0))}px`;
    return true;
  }
  const tightPage = (name, on) => document.body.classList.toggle(`frx-tight-${name}`, !!on);
  const CHAT_W = 769;
  const chatBeside = () => innerWidth >= CHAT_W;
  let chatRule = () => false;
  const hideChatWhen = (fn) => { chatRule = ownFn(fn); };
  function watchChat() {
    const on = !!chatRule();
    if (document.body.classList.contains('frx-chat-hidden') === on) return;
    document.body.classList.toggle('frx-chat-hidden', on);
    window.dispatchEvent(new Event('resize')); // the game and the Toolkit lay the page out again
  }
  chipColumns.grower = (line) => {
    const li = line.closest('li');
    for (let el = line.parentElement; el && el !== li; el = el.parentElement) {
      if (getComputedStyle(el).overflowY !== 'visible') return el;
    }
    return li;
  };
  chipColumns.undo = (line) => {
    const box = line.querySelector(':scope > .frx-chipcols');
    if (box) {
      box.querySelectorAll(':scope > .frx-chipcols-more').forEach((el) => el.remove());
      for (const c of box.children) c.hidden = false;
      box.before(...box.children);
      box.remove();
    }
    line.classList.remove('frx-has-cols');
    const grow = chipColumns.grower(line);
    if (grow) grow.style.paddingBottom = '';
  };
  let fitQueued = false;
  let fitTries = 0;
  function fitToScreen() {
    fitQueued = false;
    if (!isPhone()) return;
    const page = [...document.querySelectorAll('.view-main .page')].filter((p) => !p.classList.contains('page-on-left')).pop();
    if (!page) return;
    const nav = navbarOf(page);
    if (!pageShown(page) || barMoving(nav)) { if (++fitTries < 10) queueFit(); return; }
    fitTries = 0;
    const W = document.documentElement.clientWidth;
    const out = [...page.querySelectorAll('[class*="frx-"]'), ...(nav ? nav.querySelectorAll('[class*="frx-"]') : [])]
      .filter((el) => {
        if (el.closest('.frx-fit')) return false;
        const r = el.getBoundingClientRect();
        if (!r.width || getComputedStyle(el).position === 'fixed') return false;
        if (r.right > W + 1 || r.left < -1) return true;
        if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).display !== 'inline') return true;
        for (let p = el.parentElement; p && p !== page; p = p.parentElement) {
          if (getComputedStyle(p).overflowX === 'visible') continue;
          return r.right > p.getBoundingClientRect().right + 1;
        }
        return false;
      });
    if (!out.length) return;
    keepScroll(() => {
      for (const el of out) {
        el.classList.add('frx-fit');
        for (let p = el.parentElement; p && p !== page; p = p.parentElement) {
          if (getComputedStyle(p).whiteSpace === 'nowrap') p.classList.add('frx-fit-host');
        }
      }
    });
  }
  const queueFit = () => { if (!fitQueued && isPhone()) { fitQueued = true; setTimeout(fitToScreen, 300); } };
  onWindowChange(queueFit);
  const rowHidden = (li) => li.classList.contains('frx-row-hidden');
  const rowsShownListeners = [];
  const onRowsShown = (fn) => rowsShownListeners.push(ownFn(fn));
  function hideRowsBy(page, rows, hidden) {
    let back = false;
    rows.forEach((li, i) => {
      const on = !!hidden(li, i);
      if (rowHidden(li) === on) return;
      li.classList.toggle('frx-row-hidden', on);
      if (!on) back = true;
    });
    if (back) tellAll(rowsShownListeners, page);
  }
  function gameOrder(rows) {
    const at = rows.map((r, i) => {
      const seen = r.dataset.frxAt;
      if (seen === undefined) r.dataset.frxAt = i;
      return [r, seen === undefined ? i : Number(seen)];
    });
    return at.sort((a, b) => a[1] - b[1]).map((x) => x[0]);
  }
  function reorderRows(rows, cmp) {
    if (!cmp && (!rows.length || rows[0].dataset.frxAt === undefined)) return [...rows];
    const order = gameOrder(rows);
    if (cmp) order.sort(cmp); // stable: the game's order within ties
    if (rows.length > 1 && order.some((r, i) => r !== rows[i])) {
      const anchor = rows[rows.length - 1].nextSibling;
      for (const r of order) rows[0].parentNode.insertBefore(r, anchor);
    }
    return order;
  }
  function movedRows(order) {
    const at = order.map((r) => Number(r.dataset.frxAt));
    const len = at.map(() => 1);
    const prev = at.map(() => -1);
    for (let i = 0; i < at.length; i++) {
      for (let j = 0; j < i; j++) if (at[j] < at[i] && len[j] + 1 > len[i]) { len[i] = len[j] + 1; prev[i] = j; }
    }
    const keep = new Set();
    for (let i = len.indexOf(Math.max(0, ...len)); i >= 0; i = prev[i]) keep.add(i);
    const out = new Map();
    order.forEach((r, i) => { if (!keep.has(i)) out.set(r, i < at[i] ? 'up' : 'down'); });
    return out;
  }
  let boxEl = null;
  function closeBox() { if (boxEl) { boxEl.remove(); boxEl = null; } }
  function toolkitBox(title, draw, onTap) {
    closeBox();
    boxEl = document.createElement('div');
    boxEl.className = 'frx-box-dim';
    const fill = () => {
      boxEl.innerHTML = `<div class="frx-box" role="dialog" aria-label="${esc(title)}"><div class="frx-box-top">${TAG}<div class="frx-box-title">${esc(title)}</div></div>`
        + `<div class="frx-box-body">${draw()}</div><a href="javascript:;" class="frx-box-close">Close</a></div>`;
    };
    fill();
    boxEl.addEventListener('click', (e) => {
      if (e.target === boxEl || e.target.closest('.frx-box-close')) { closeBox(); return; }
      const el = e.target.closest('[data-frx-box]');
      if (!el) return;
      e.preventDefault();
      const top = boxEl.querySelector('.frx-box-body').scrollTop;
      try { onTap(el); } catch (err) { problem(err, 'A choice in the Toolkit\'s box failed'); }
      if (boxEl) { fill(); boxEl.querySelector('.frx-box-body').scrollTop = top; }
    });
    document.body.appendChild(boxEl);
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeBox(); });
  const boxPick = (name, choices, now) => `<div class="frx-box-pick">${choices.map(([v, label]) => `<a href="javascript:;" data-frx-box="${esc(name)}" data-v="${esc(v)}"${String(v) === String(now) ? ' class="is-on"' : ''}>${esc(label)}</a>`).join('')}</div>`;
  const boxSwitch = (name, label, on) => `<a href="javascript:;" class="frx-box-switch${on ? ' is-on' : ''}" data-frx-box="${esc(name)}" data-v="${on ? '' : '1'}" role="switch" aria-checked="${on}"><span>${esc(label)}</span><i></i></a>`;
  const boxChoice = (name, v, label, sub, on) => `<a href="javascript:;" class="frx-box-choice${on ? ' is-on' : ''}" data-frx-box="${esc(name)}" data-v="${esc(v)}"><i></i><span>${esc(label)}${sub ? `<small>${esc(sub)}</small>` : ''}</span></a>`;
  const boxAmount = (name, now, max) => {
    const step = (v, label) => `<a href="javascript:;" class="frx-chip frx-act" data-frx-box="${esc(name)}" data-v="${v}">${label}</a>`;
    const jumps = [...new Set([1, 2, 3, 5, 10, max])].filter((n) => n >= 1 && n <= max);
    return `<div class="frx-box-amt">${step('-', '−')}<b>${num(now)}</b>${step('+', '+')}</div>`
      + (jumps.length > 1 ? boxPick(name, jumps.map((n) => [n, n === max && n > 10 ? 'Max' : num(n)]), now) : '');
  };
  const boxAmountAfter = (now, v, max) => Math.max(1, Math.min(max, v === '-' ? now - 1 : v === '+' ? now + 1 : Number(v) || 1));
  const boxGo = (name, label) => `<a href="javascript:;" class="frx-box-go" data-frx-box="${esc(name)}">${label}</a>`;
  const sortMenus = {};
  const sortMenu = (def) => { sortMenus[def.key] = { ...def, on: runningFeature, ways: [{ key: 'game', label: 'The game\'s order' }, ...def.ways] }; };
  function sortChosen(key) {
    const s = store.get(`sort.${key}`, {});
    const def = sortMenus[key];
    return { ...s, way: def && def.ways.some((w) => w.key === s.way) ? s.way : 'game', desc: !!s.desc };
  }
  function sortCompare(key) {
    const def = sortMenus[key];
    const s = sortChosen(key);
    const way = def.ways.find((w) => w.key === s.way);
    if (!way.value) return null;
    const seen = new Map();
    const val = (r) => { if (!seen.has(r)) seen.set(r, way.value(r)); return seen.get(r); };
    return (a, b) => {
      const x = val(a);
      const y = val(b);
      if (x === undefined || y === undefined) return (x === undefined) - (y === undefined); // no value: at the end, either way
      const d = typeof x === 'string' ? x.localeCompare(y) : x - y;
      return s.desc ? -d : d;
    };
  }
  const sortWords = (way) => way.words || ['Lowest first', 'Highest first'];
  function sortButton(key) {
    const def = sortMenus[key];
    const s = sortChosen(key);
    const way = def.ways.find((w) => w.key === s.way);
    const arrow = way.value ? ` ${s.desc ? '↓' : '↑'}` : '';
    return `<a href="javascript:;" class="frx-chip frx-act frx-sort-btn" data-frx-sort="${esc(key)}" title="${esc(way.value ? sortWords(way)[s.desc ? 1 : 0] : 'Choose how this list is sorted')}">${TAG} Sort: <b>${esc(way.label)}</b>${arrow}</a>`;
  }
  function openSortBox(key) {
    const def = sortMenus[key];
    if (!def || (def.on && !featureOn(def.on))) return;
    toolkitBox(def.title, () => {
      const s = sortChosen(key);
      const way = def.ways.find((w) => w.key === s.way);
      const [up, down] = sortWords(way);
      return `<div class="frx-box-set">${boxPick('desc', [['', `↑ ${up}`], ['1', `↓ ${down}`]], s.desc ? '1' : '')}`
        + `${(def.switches || []).map((w) => boxSwitch(w.key, w.label, !!s[w.key])).join('')}</div>`
        + `<div class="frx-box-list">${def.ways.map((w) => boxChoice('way', w.key, w.label, w.sub, w.key === s.way)).join('')}</div>`;
    }, (el) => {
      const s = store.get(`sort.${key}`, {});
      const name = el.dataset.frxBox;
      s[name] = name === 'way' ? el.dataset.v : !!el.dataset.v;
      store.set(`sort.${key}`, s);
      def.apply();
      document.querySelectorAll(`.frx-sort-btn[data-frx-sort="${CSS.escape(key)}"]`).forEach((b) => { b.outerHTML = sortButton(key); });
    });
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.frx-sort-btn[data-frx-sort]');
    if (!b) return;
    e.preventDefault();
    openSortBox(b.dataset.frxSort);
  });
  debugInfo(34, 'Sorted lists', () => Object.keys(sortMenus).map((k) => { const s = sortChosen(k); return `${k}: ${s.way}${s.way === 'game' ? '' : s.desc ? ' (highest first)' : ' (lowest first)'}${Object.keys(s).filter((x) => !['way', 'desc'].includes(x) && s[x]).map((x) => `, ${x}`).join('')}`; }).join('; ') || 'none');
  const shopSells = (url) => {
    const s = shopStock[url];
    return s ? { at: s.at, ids: s.items || Object.keys(s.prices || {}).map(Number), closed: !!s.closed } : null;
  };
  const shopsSelling = (id) => [...new Map(Object.entries(shopStock).filter(([, s]) => !s.closed && s.ids.includes(Number(id)))
    .sort(([, a], [, b]) => a.at - b.at).map(([url, s]) => [s.name, { url, name: s.name, at: s.at }])).values()];
  const campOpen = (t) => gameWeekday(t) === 3;
  const campWeek = (t) => {
    const d = new Date(`${gameDay(t)}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 4) % 7)); // back to that week's Wednesday
    return d.toISOString().slice(0, 10);
  };
  const megaCount = () => (masteryState().at ? Object.values(masteryState().items).filter((m) => m.mega).length : null);
  let bucks = store.get('goals.bucks', null);
  debugInfo(160, 'Borgen Buck rate', () => (bucks
    ? `every ${bucks.rate}${bucks.progress !== null ? `, progress ${bucks.progress}` : ''}, ${bucks.mega ?? '?'} Mega then, read ${ago(bucks.at)}` : 'not read'));
  function watchCamp() {
    for (const page of pages('tent')) {
      const t = page.textContent.replace(/\s+/g, ' ');
      const said = (t.match(/Every ([\d,]+) Ancient Coins you spend/i) || [])[1];
      const prog = (t.match(/Progress:\s*([\d,]+)\s*\/\s*([\d,]+)/i) || [])[1];
      if (!said) continue;
      const now = { rate: toCount(said), progress: prog ? toCount(prog) : null, mega: megaCount() };
      if (bucks && bucks.rate === now.rate && bucks.progress === now.progress && bucks.mega === now.mega) continue;
      bucks = { at: Date.now(), ...now };
      store.set('goals.bucks', bucks);
    }
  }
  const ownFetches = new Set(); // addresses the Toolkit itself is reading (fetchPage), for watchGameFetches
  async function fetchPage(url, why = '') {
    const startedAt = Date.now();
    const u = new URL(url, location.origin);
    ['cachebuster', 'pagewidth'].forEach((k) => u.searchParams.delete(k));
    const page = u.pathname.replace(/^\//, '') + u.search;
    try {
      ownFetches.add(new URL(url, location.origin).href); // (not one of the game's actions: see watchGameFetches)
      setTimeout(() => ownFetches.delete(new URL(url, location.origin).href), 60000);
      const res = await fetch(url, { credentials: 'same-origin' });
      if (!res.ok) throw new Error(`${url}: ${res.status}`);
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      logPush('debug.requests', { at: startedAt, page, why, ms: Date.now() - startedAt, ok: true }, 50);
      return doc;
    } catch (e) {
      logPush('debug.requests', { at: startedAt, page, why, ms: Date.now() - startedAt, ok: false }, 50);
      throw e;
    }
  }
  const READ_SPACE = 2000;
  const READ_AGAIN = 10 * 60 * 1000;
  const spacedTried = new Map(); // "kind:id" -> when its read last ran this session
  const spacedBusy = new Set(); // the kinds being read now
  async function readSpaced(page, kind, list, known, save, after = null) {
    if (spacedBusy.has(kind)) return;
    const todo = list.filter((x) => !known(x) && Date.now() - (spacedTried.get(`${kind}:${x.id}`) || 0) > READ_AGAIN);
    if (!todo.length) return;
    spacedBusy.add(kind);
    try {
      for (const x of todo) {
        if (!onScreen(page)) break; // left the page
        if (known(x)) continue; // opened by hand meanwhile
        spacedTried.set(`${kind}:${x.id}`, Date.now());
        try { save(x, await fetchPage(x.url, x.why)); } catch { /* failed: waits before retrying */ }
        if (after) after(x);
        await new Promise((r) => setTimeout(r, READ_SPACE));
      }
    } finally { spacedBusy.delete(kind); }
  }
  const AFTER_SETTLE = 1000;
  const actionReads = {}; // key -> { busy, again, timer, ran }
  function afterAction(key, read, settle = AFTER_SETTLE) {
    const s = actionReads[key] || (actionReads[key] = { busy: null, again: false, timer: 0, ran: 0 });
    if (s.busy) { s.again = true; return; }
    const go = () => {
      s.timer = 0;
      s.ran = Date.now();
      s.busy = Promise.resolve().then(read).catch((e) => problem(e, `Reading after your action failed (${key})`))
        .finally(() => { s.busy = null; if (s.again) { s.again = false; afterAction(key, read, settle); } });
    };
    clearTimeout(s.timer);
    if (Date.now() - s.ran >= settle) go(); else s.timer = setTimeout(go, settle - (Date.now() - s.ran));
  }
  debugInfo(22, 'Reads after your actions', () => `at once, then at most one a second per kind while you keep tapping; now: ${
    Object.entries(actionReads).filter(([, s]) => s.busy || s.timer || s.again).map(([k, s]) => `${k} ${s.busy ? 'reading' : 'waiting'}${s.again ? ' (+1 queued)' : ''}`).join(', ') || 'none'}`);
  const BUDDY_FRESH = 7 * 864e5;
  const BUDDY_RETRY = 36e5;
  const BUDDY_MAX = 300;
  debugInfo(120, 'buddy.farm items saved', () => Object.keys(store.get('buddy.items', {})).length);
  const buddyListeners = [];
  const onBuddyItem = (fn) => buddyListeners.push(ownFn(fn));
  const buddySlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+/, '');
  const buddyLink = (path = '') => `<a class="frx-link" href="https://buddy.farm/${esc(path)}" target="_blank" rel="noopener">buddy.farm</a>`;
  const buddyLinks = (html, path = '') => html.replace(/buddy\.farm/g, () => buddyLink(path));
  let buddyBusy = false;
  let buddyNext = null;
  let buddyCache = null; // the saved items, read from storage once
  const BUDDY_V = 4; // 4: rew and pws (which requests and passwords give it), for "already received"
  const buddyFresh = (saved) => saved && (saved.fail || (saved.v === BUDDY_V && saved.at >= (quests.newAt || 0)))
    && Date.now() - saved.at < (saved.fail ? BUDDY_RETRY : BUDDY_FRESH);
  function buddyItem(id, name, stillWanted = () => true) {
    if (!buddyCache) buddyCache = store.get('buddy.items', {});
    const saved = buddyCache[id];
    if (!buddyFresh(saved) && name) {
      buddyNext = { id, name, stillWanted };
      buddyPump();
    }
    return saved || null;
  }
  async function buddyPump() {
    if (buddyBusy || !buddyNext) return;
    const { id, name, stillWanted } = buddyNext;
    buddyNext = null;
    if (!stillWanted() || buddyFresh(buddyCache[id])) return;
    buddyBusy = true;
    const slug = buddySlug(name);
    const startedAt = Date.now();
    let entry;
    try {
      const res = await fetch(`https://buddy.farm/page-data/i/${slug}/page-data.json`);
      if (!res.ok) throw new Error(`buddy.farm ${slug}: ${res.status}`);
      const it = (await res.json()).result.data.farmrpg.items[0];
      if (!it || Number(it.id) !== Number(id)) throw new Error(`buddy.farm ${slug}: not item ${id}`);
      entry = { at: Date.now(), v: BUDDY_V, ...buddySummary(it) };
      logPush('debug.requests', { at: startedAt, page: `buddy.farm/i/${slug}`, why: 'item uses', ms: Date.now() - startedAt, ok: true }, 50);
    } catch (e) {
      entry = { at: Date.now(), fail: 1 };
      logPush('debug.requests', { at: startedAt, page: `buddy.farm/i/${slug}`, why: 'item uses', ms: Date.now() - startedAt, ok: false }, 50);
    }
    const all = store.get('buddy.items', {}); // another tab may have saved some meanwhile
    all[id] = entry;
    const ids = Object.keys(all);
    if (ids.length > BUDDY_MAX) {
      ids.sort((a, b) => all[a].at - all[b].at).slice(0, ids.length - BUDDY_MAX).forEach((k) => delete all[k]);
    }
    store.set('buddy.items', all);
    buddyCache = all;
    buddyBusy = false;
    tellAll(buddyListeners, Number(id));
    setTimeout(buddyPump, 1000);
  }
  function buddySummary(it) {
    const list = (k) => it[k] || [];
    const ends = (q) => (q.endDate ? Date.parse(q.endDate) || 0 : 0);
    const ing = list('recipeIngredientItems');
    return {
      req: list('requiredForQuests').filter((r) => !r.quest.isHidden).map((r) => [r.quest.id, r.quest.name, r.quantity, ends(r.quest)]),
      crafts: ing.filter((r) => r.item.canCraft).length,
      meals: ing.filter((r) => r.item.canCook).length,
      teaches: (it.cookingRecipeCookable && it.cookingRecipeCookable.name) || '',
      wellIn: list('wishingWellInputItems').length,
      tradeIn: list('exchangeCenterInputs').length,
      opens: list('locksmithItems').length ? 1 : 0,
      keyFor: list('locksmithKeyItems').length,
      drops: list('dropRatesItems').map((d) => {
        const r = d.dropRates || {};
        if (r.location) return [{ fishing: 'fish', mining: 'mine' }[r.location.type] || 'explore', r.location.name];
        return r.seed ? ['farm', r.seed.name] : null;
      }).filter(Boolean),
      craft: it.canCraft && list('recipeItems').length ? 1 : 0,
      cook: it.canCook ? 1 : 0,
      made: list('manualProductions').map((m) => m.lineOne).filter(Boolean),
      buy: it.canBuy ? it.buyPrice || 0 : null,
      flea: it.canFleaMarket ? 1 : 0,
      boxes: list('locksmithOutputItems').length,
      rewards: list('rewardForQuests').filter((r) => !r.quest.isHidden).reduce((n, r) => {
        n[ends(r.quest) && ends(r.quest) < Date.now() ? 1 : 0] += 1;
        return n;
      }, [0, 0]),
      rew: list('rewardForQuests').filter((r) => !r.quest.isHidden).map((r) => [r.quest.id, r.quest.name, ends(r.quest)]),
      pws: list('passwordItems').map((r) => (r.password && r.password.password) || '').filter(Boolean),
      npc:list('npcRewards').map((r) => [r.npc.name, r.level]),
      pets: list('petItems').map((r) => [r.pet.name, r.level]),
      skills: [...new Set(list('skillLevelRewards').map((r) => r.skill))],
      tower: list('towerRewards').length,
      temple: list('templeRewardItems').length,
      wellOut: list('wishingWellOutputItems').length,
      tradeOut: list('exchangeCenterOutputs').length,
      quiz: list('quizRewards').length,
      pw: list('passwordItems').length,
      cc: list('communityCenterOutputs').length,
      cards: list('cardsTrades').map((c) => [...CARD_SUITS.map(([field]) => c[field] || 0), c.outputQuantity || 1]),
    };
  }
  const GAME_PAGES = {
    'Help Requests': 'quests.php', Workshop: 'workshop.php', 'My Kitchen': 'kitchen.php', 'Wishing Well': 'well.php',
    'Exchange Center': 'exchange.php', Locksmith: 'locksmith.php', 'Flea Market': 'flea.php', 'The Tower': 'tower.php',
    'Temple of Reward': 'temple.php', Schoolhouse: 'schoolhouse.php', 'Community Center': 'comm.php',
    'Post Office': 'postoffice.php', 'Secret Password Log': 'popwlog.php', 'Friendship Levels': 'npclevels.php', Pets: 'pets.php',
    'Country Store': 'store.php', Exploring: 'explore.php', Fishing: 'fish.php', Mining: 'mine.php',
    'Borgen\'s Camp': 'tent.php', 'Borgen Mercantile': 'bmerc.php', Tower: 'tower.php',
    Home: 'index.php', Inventory: 'inventory.php', Mastery: 'mastery.php', Perks: 'perks.php', 'Farm Supply': 'supply.php',
    'House of Cards': 'wiki.php?page=House+Of+Cards', Museum: 'museum.php', Polls: 'polls.php',
    'Change Notification Settings': 'settings_notifications.php',
  };
  function noticeLink(after, href, html, tip) {
    after.frxNotice = after.frxNotice || after.textContent.trim(); // the game's own words, kept for redraws
    setHtml(after, `<a class="frx-link frx-notice" href="${esc(href)}" title="${esc(tip)}">${html}</a>`);
  }
  let pollsSeen = store.get('polls', null);
  let pollsTried = 0;
  let pollsShown = false; // the Toolkit Menu asked for Home's poll link this session (its setting is on)
  function readPolls(root) {
    const rows = [...root.querySelectorAll('a[href^="poll.php?id="]')];
    if (!rows.length) return false;
    const voted = rows.findIndex((a) => a.querySelector('.item-after .f7-icons'));
    const open = rows.slice(0, voted < 0 ? rows.length : voted)
      .map((a) => [hrefId(a), ((a.querySelector('.item-title') || {}).firstChild || { textContent: '' }).textContent.trim()]);
    pollsSeen = { at: Date.now(), open };
    store.set('polls', pollsSeen);
    return true;
  }
  function watchPolls() {
    const p = newest('polls');
    if (p && !p.frxPollsRead && readPolls(p)) p.frxPollsRead = true;
  }
  function needPolls() {
    if ((pollsSeen && pollsSeen.open.length) || Date.now() - pollsTried < 36e5) return;
    pollsTried = Date.now();
    fetchPage('polls.php', 'the polls you haven\'t voted in, for Home\'s NEW POLL (once per new poll)')
      .then((doc) => { if (readPolls(doc.body) && pollsShown) keepScroll(pollNotice); })
      .catch((e) => problem(e, 'Reading the Polls page failed'));
  }
  function pollNotice() {
    pollsShown = true;
    const home = [...document.querySelectorAll('.page[data-page^="index"]')].filter((p) => /^index(-\d+)?$/.test(p.dataset.page) && onScreen(p)).pop();
    for (const after of document.querySelectorAll('a[href="town.php"] .item-after')) {
      const words = after.frxNotice || after.textContent.trim();
      if (!/^new poll$/i.test(words)) continue;
      const open = pollsSeen ? pollsSeen.open : [];
      if (!open.length) needPolls();
      if (open.length === 1) {
        const [id, title] = open[0];
        noticeLink(after, `poll.php?id=${id}`, `${esc(words)}<span class="frx-poll-more"> (<span class="frx-poll-title">${esc(title)}</span>)</span>`, `Toolkit: opens the poll "${title}"`);
      } else {
        noticeLink(after, GAME_PAGES.Polls, `${esc(words)}${open.length ? `<span class="frx-poll-more"> (${open.length} polls)</span>` : ''}`, 'Toolkit: opens the Polls page');
      }
    }
    if (home && pollsSeen && pollsSeen.open.length && !home.querySelector('a[href="town.php"] .item-after')
      ?.textContent.match(/new poll/i)) {
      pollsSeen = { at: Date.now(), open: [] };
      store.set('polls', pollsSeen);
    }
  }
  function farmHref(url) {
    const id = hrefId(document.querySelector('a[href^="xfarm.php?id="]'));
    return id ? `${url}?id=${id}` : url;
  }
  function buildingLink(name, url, tip = '') {
    const u = unlockOf(name);
    const all = [tip, u && u[0] ? `Unlocks at ${u[0]}` : ''].filter(Boolean).join(SEP);
    return `<a class="frx-link" href="${esc(farmHref(url))}"${all ? ` title="${esc(all)}"` : ''}>${esc(name)}</a>`;
  }
  let farmBuildings = store.get('farm.buildings', null); // { at, pages: ['coop.php', ...] }
  function watchFarmBuildings() {
    const page = newest('xfarm');
    if (!page || page.frxFarmRead) return;
    const title = titleBlock(page, /Around Your Farm/i);
    const card = underTitle(title);
    const farm = hrefId(document.querySelector('a[href^="xfarm.php?id="]')) || Number(pageQuery(page).id);
    if (!card || !farm) return; // not drawn yet
    const links = [...new Set([...card.querySelectorAll('a[href*=".php?id="]')].filter((a) => hrefId(a) === farm)
      .map((a) => a.getAttribute('href').split('?')[0]))].sort();
    if (!links.length) return; // not drawn yet
    page.frxFarmRead = true;
    if (!farmBuildings || JSON.stringify(farmBuildings.pages) !== JSON.stringify(links)) {
      farmBuildings = { at: Date.now(), pages: links };
      store.set('farm.buildings', farmBuildings);
    }
  }
  const onFarm = (url) => (farmBuildings ? farmBuildings.pages.includes(url) : undefined);
  const plotCount = (page) => page.querySelectorAll('#crops [class*="col-"], #crops-condensed [class*="col-"]').length
    || page.querySelectorAll('img.cropitem').length;
  let farmPlotCount = store.get('farm.plots', 0) || store.get('crops.plots', 0);
  try { localStorage.removeItem('frx.crops.plots'); } catch { /* storage blocked */ }
  if (farmPlotCount && !store.get('farm.plots', 0)) store.set('farm.plots', farmPlotCount);
  const farmPlots = () => farmPlotCount;
  debugInfo(115, 'Farm', () => `${farmPlotCount ? `${farmPlotCount} plots` : 'plots not seen yet'}; buildings: ${farmBuildings
    ? `${farmBuildings.pages.join(', ')} (read ${ago(farmBuildings.at)})` : 'not seen yet'}${grouped ? `; grouped view: ${grouped}` : ''}`);
  let grouped = '';
  const isGrouped = (page) => !!page.querySelector('#condensed');
  function watchFarmPlots() {
    const page = newest('xfarm');
    grouped = page ? (isGrouped(page) ? 'on' : '') : grouped;
    if (page && isGrouped(page) && !page.querySelector('#crops [class*="col-"]')) return;
    const n = page ? plotCount(page) : 0;
    if (!n || n === farmPlotCount) return;
    farmPlotCount = n;
    store.set('farm.plots', n);
  }
  function boostsText(boosts) {
    const out = [];
    const pct = boosts.filter((b) => b[0] === 'perk' && b[2].startsWith('+'));
    const sum = (list) => list.reduce((n, b) => n + Number(b[2].slice(1, -1)), 0);
    const mine = pct.filter((b) => hasPerk(b[1]));
    const rest = pct.filter((b) => !hasPerk(b[1]));
    if (mine.length) out.push(`+${sum(mine)}% with your ${andList(mine.map((b) => esc(b[1])))}`);
    if (rest.length) out.push(`${andList(rest.map((b) => esc(b[1])))} would add +${sum(rest)}%`);
    for (const [kind, name, eff, mealId] of boosts) {
      if (kind === 'perk' && eff.startsWith('+')) continue;
      const n = esc(name);
      if (kind === 'meal') {
        const say = eff === 'double' ? 'doubled' : eff === 'fast' ? 'twice as fast' : eff;
        out.push(effectEnd(mealId) ? `${say} while your ${itemLink(mealId, n)} runs` : `${say} with a ${itemLink(mealId, n)} running`);
      } else if (hasPerk(name)) {
        out.push(eff === 'double' ? `doubled with your ${n}` : `twice as fast with your ${n}`);
      } else {
        out.push(eff === 'double' ? `${n} doubles it` : `${n} makes it twice as fast`);
      }
    }
    return out;
  }
  function producedLines(id) {
    return (PRODUCED[id] || []).map(([bld, url, often, , from, gives, boosts]) => {
      const has = onFarm(url);
      const parts = [`Produced by ${has ? 'your' : 'the'} ${buildingLink(bld, url)} farm building`];
      if (from.length === 1 && gives !== 1) parts.push(`<b>${Number.isInteger(gives) ? num(gives) : gives}</b> from each ${itemLink(from[0][0])}`);
      else if (from.length) parts.push(`from ${from.map(([i, n]) => `<b>${num(n)}</b> ${itemLink(i)}`).join(' + ')}`);
      parts.push(esc(often));
      parts.push(...boostsText(boosts));
      if (has === false) {
        const u = unlockOf(bld);
        parts.push(`not on your farm yet${u && u[0] ? `: unlocks at ${esc(u[0])}` : ''}`);
      }
      return parts.join(SEP);
    });
  }
  function usedByLines(id) {
    const by = new Map();
    for (const [out, rows] of Object.entries(PRODUCED)) {
      for (const [bld, url, , , from] of rows) {
        if (!from.some(([i]) => i === Number(id))) continue;
        const b = by.get(bld) || { url, outs: [] };
        b.outs.push(Number(out));
        by.set(bld, b);
      }
    }
    const used = (bld, url, what) => `Used by ${onFarm(url) ? 'your' : 'the'} ${buildingLink(bld, url)} farm building: ${what}`;
    return [...[...by].map(([bld, b]) => used(bld, b.url, b.outs.map((o) => itemLink(o)).join(', '))),
      ...(BUILDINGS[id] || []).map(([bld, url, does]) => used(bld, url, esc(does)))];
  }
  const infoButton = () => '<a href="javascript:;" class="frx-info" title="What the Library says">ⓘ</a>';
  const infoBlock = (lines, page) => `<div class="frx-info-full">${lines.filter(Boolean).map((l) => `<div>${esc(l)}</div>`).join('')}${page
    ? `<div><a class="frx-link" href="${esc(libraryHref(page))}">Library: ${esc(page)}</a></div>` : ''}</div>`;
  const tipHtml = (html, tip) => (tip ? `<span class="frx-tip" title="${esc(tip)}">${html}</span>` : html);
  function gameLink(name, tip = '', text = esc(name)) {
    const href = GAME_PAGES[name] || placeHref(name); // an exploring, fishing or mining place: its own page
    const u = unlockOf(name);
    if (u && u[0]) tip = [tip, `Unlocks at ${u[0]}`].filter(Boolean).join(SEP);
    const html = href ? `<a class="frx-link" href="${esc(href)}"${tip ? ` title="${esc(tip)}"` : ''}>${text}</a>` : tipHtml(text, tip);
    return GAME_PAGES[name] ? html : buddyName(html, 'place', name);
  }
  const namesHtml = (list, shown = 3) => (list.length > shown
    ? `${list.slice(0, shown).map((x) => x[0]).join(', ')} and ${tipHtml(`${num(list.length - shown)} more`, tipList(list.slice(shown).map((x) => x[1])))}`
    : list.map((x) => x[0]).join(', '));
  const labelledHtml = (label, list, tip = '', text = esc(label), shown = 3) => (list.length
    ? `${gameLink(label, tip, text)}: ${namesHtml(list, shown)}` : '');
  const saidHtml = (name, text, linkText) => (phone) => (phone ? `${gameLink(name, '', linkText)}: ${text}` : gameLink(name, text, linkText));
  const saidTipHtml = (label, text) => (phone) => (phone ? `${esc(label)}: ${text}` : tipHtml(esc(label), text));
  function campHtml(id) {
    const weeks = campWeeks(id);
    if (!weeks.length) return '';
    const [day, price] = weeks[weeks.length - 1];
    const now = day === gameDay() ? 'on sale this week' : `last sold ${dayText(day)}`;
    const line = `${num(price)} Ancient Coins, ${now}`;
    const tip = weeks.length > 1 ? `${line}\nWeeks known:\n${tipList(weeks.slice().reverse().map(([d, p]) => `${dayText(d)}: ${num(p)} Ancient Coins`))}` : line;
    return (phone) => (phone ? `${gameLink('Borgen\'s Camp', tip)}: ${esc(line)}` : gameLink('Borgen\'s Camp', tip));
  }
  const libraryLink = (id) => (LIBRARY[id]
    ? `<a class="frx-link" href="${esc(libraryHref(LIBRARY[id]))}" title="This item's page in the Library">Library</a>`
    : '');
  const MISSING_MAX = 150;
  const IN_DATA = {
    item: (id) => !!ITEMS[id],
    place: (key) => { const [kind, id] = key.split(':'); return Object.values(PLACES[kind] || {}).includes(Number(id)); },
    'locked place': (id) => !!UNLOCK_ITEMS[id],
    townsfolk: (file) => !!NPCS[file],
    adventure: (id) => !!ADVENTURES[id],
    quiz: (id) => !!QUIZZES[id],
    pet: (name) => !!BUDDY_PAGES.pet[name],
    quest: (id) => questKnown().has(Number(id)),
  };
  let questIds = null;
  function questKnown() {
    if (!questIds) {
      let at = 0;
      questIds = new Set(QUEST_IDS.split(' ').map((s) => { at += parseInt(s, 36); return at; }));
    }
    return questIds;
  }
  function watchNewThings() {
    const once = (p, fn) => { if (!p || p.frxNewThings || p.classList.contains('page-on-left')) return; if (fn(p)) p.frxNewThings = true; };
    const listed = (p, href) => [...p.querySelectorAll(`a[href^="${href}"]`)].map((a) => {
      const t = a.querySelector('.item-title');
      return { id: hrefId(a), name: ((t && t.firstChild && t.firstChild.textContent) || a.textContent || '').trim() };
    });
    once(newest('radv'), (p) => { const l = listed(p, 'storylaunch.php?id='); l.forEach((x) => notInData('adventure', x.id, x.name, 'the Redbrook Adventures list')); return l.length; });
    for (const p of pages('storylaunch')) once(p, (pg) => { const id = Number(pageQuery(pg).id); if (id) notInData('adventure', id, pageTitle(pg), 'its own page'); return id; });
    for (const p of pages('quiz')) once(p, (pg) => { const id = Number(pageQuery(pg).id); if (id) notInData('quiz', id, pageTitle(pg), 'its own page'); return id; });
    once(newest('pets'), (p) => { const l = listed(p, 'pet.php?id='); l.forEach((x) => x.name && notInData('pet', x.name, x.name, 'the Pets list')); return l.length; });
    for (const p of document.querySelectorAll('.view-main .page[data-page="town"], .view-main .page[data-page^="index"]')) {
      once(p, (pg) => {
        const rows = [...pg.querySelectorAll('li a[href*=".php"]')].filter((a) => a.querySelector('.item-title'));
        let added = false;
        for (const a of rows) {
          const url = a.getAttribute('href').split('?')[0];
          if (linksSeen[url] || /^(wiki|item)\.php$/.test(url)) continue; // the Library and items aren't places
          const t = a.querySelector('.item-title');
          const first = [...t.childNodes].map((n) => n.textContent.trim()).find(Boolean) || '';
          linksSeen[url] = [first.replace(/\s+/g, ' ').slice(0, 60), Date.now()];
          added = true;
        }
        if (added) store.set('links.seen', linksSeen);
        return rows.length;
      });
    }
    for (const p of document.querySelectorAll('.view-main .page[data-page]')) {
      const name = p.dataset.page.replace(/-\d+$/, ''); // a page opened again: "index-1"
      if (pagesSeen[name] || p.classList.contains('page-on-left')) continue;
      pagesSeen[name] = [Date.now(), (pageUrl(p) || '').split('?')[0]];
      store.set('pages.seen', pagesSeen);
    }
  }
  const PAGES_LEARN = 3 * 864e5;
  const pagesSeen = store.get('pages.seen', {}); // page name -> [first seen, its address]
  const pagesSince = store.get('pages.since', 0) || (store.set('pages.since', Date.now()), Date.now());
  debugInfo(114.5, 'Game pages first seen in the last 30 days', () => (Date.now() - pagesSince < PAGES_LEARN
    ? `learning the pages you visit until ${stampText(pagesSince + PAGES_LEARN)}`
    : Object.entries(pagesSeen).filter(([, [at]]) => at - pagesSince > PAGES_LEARN && Date.now() - at < 30 * 864e5)
      .map(([n, [at, url]]) => `${n} (${url}), ${stampText(at)}`).join('; ') || 'none'));
  const LINKS_LEARN = 8 * 864e5;
  const linksSeen = store.get('links.seen', {}); // address -> [its name on Town or Home, first seen]
  const linksSince = store.get('links.since', 0) || (store.set('links.since', Date.now()), Date.now());
  debugInfo(114.6, 'Shops and buildings first linked from Town or Home in the last 30 days', () => (Date.now() - linksSince < LINKS_LEARN
    ? `learning what's there until ${stampText(linksSince + LINKS_LEARN)}`
    : Object.entries(linksSeen).filter(([, [, at]]) => at - linksSince > LINKS_LEARN && Date.now() - at < 30 * 864e5)
      .map(([url, [name, at]]) => `${name} (${url}), ${stampText(at)}`).join('; ') || 'none'));
  const dataMissing = store.get('data.missing', {});
  const missingKind = (k) => k.slice(0, k.indexOf(':'));
  const missingGone = Object.keys(dataMissing).filter((k) => !IN_DATA[missingKind(k)] || IN_DATA[missingKind(k)](k.slice(k.indexOf(':') + 1)));
  missingGone.forEach((k) => delete dataMissing[k]);
  if (missingGone.length) store.set('data.missing', dataMissing);
  function notInData(kind, key, name, where) {
    const k = `${kind}:${key}`;
    const shown = String(name || '').replace(/\s+/g, ' ').trim();
    const old = dataMissing[k];
    if (old ? old[0] || !shown : IN_DATA[kind](String(key))) return; // noted (a name seen later fills an empty one), or in the data
    dataMissing[k] = [shown, old ? old[1] : where, old ? old[2] : Date.now()];
    const keys = Object.keys(dataMissing);
    if (keys.length > MISSING_MAX) keys.sort((a, b) => dataMissing[a][2] - dataMissing[b][2]).slice(0, keys.length - MISSING_MAX).forEach((x) => delete dataMissing[x]);
    store.set('data.missing', dataMissing);
  }
  debugInfo(114, 'Seen in the game, not in the Toolkit\'s data', () => Object.entries(dataMissing).sort((a, b) => a[1][2] - b[1][2])
    .map(([k, [name, where, at]]) => `${missingKind(k)} ${name || '(no name shown)'} (${k.slice(k.indexOf(':') + 1)}), ${where}, ${stampText(at)}`).join('; ') || 'nothing');
  let places = store.get('places', {});
  debugInfo(110, 'Places known (Explore, Go Fishing, the Mines)', () => `${Object.keys(places).length}: ${Object.keys(places).join(', ') || 'none'}`);
  const PLACE_LISTS = { explore: 'the Explore list', fish: 'the Go Fishing list', mine: 'the Mines list' };
  const KIND_OF_PAGE = { 'area.php': 'explore', 'fishing.php': 'fish', 'mining.php': 'mine' };
  const theName = (name) => (/^\S+['’]s /.test(name) ? name : `the ${name}`);
  const lockedRows = (page) => [...page.querySelectorAll('.page-content li a[href^="item.php?id="]')]
    .map((a) => ({ li: a.closest('li'), id: hrefId(a) }))
    .filter((r) => r.id && /\?\?\?|Missing Required/i.test(r.li.textContent));
  function watchPlaces() {
    for (const name of ['explore', 'fish', 'mine']) {
      const page = newest(name);
      if (!page || page.frxPlaces) continue;
      const found = {};
      for (const a of page.querySelectorAll('a[href^="area.php?id="], a[href^="fishing.php?id="], a[href^="mining.php?id="]')) {
        const t = a.querySelector('.item-title');
        const n = t && t.firstChild && t.firstChild.textContent;
        if (n && n.trim()) found[n.trim()] = a.getAttribute('href');
      }
      if (!Object.keys(found).length) continue;
      page.frxPlaces = true;
      for (const [n, h] of Object.entries(found)) {
        const kind = KIND_OF_PAGE[h.split('?')[0]];
        const id = Number(new URLSearchParams(h.split('?')[1] || '').get('id'));
        if (kind && id) notInData('place', `${kind}:${id}`, n, PLACE_LISTS[name]);
      }
      for (const { id } of lockedRows(page)) notInData('locked place', id, `needs ${itemName(id)}`, `a locked row on ${PLACE_LISTS[name]}`);
      if (Object.entries(found).some(([n, h]) => places[n] !== h)) { places = { ...places, ...found }; store.set('places', places); }
    }
  }
  const unlockOf = (name) => {
    const n = name.replace(/^My /, '').toLowerCase();
    const key = Object.keys(UNLOCKS).find((k) => k.toLowerCase() === n);
    return key ? UNLOCKS[key] : null;
  };
  const libraryHref = (page) => `wiki.php?page=${encodeURIComponent(page).replace(/%20/g, '+')}`;
  const libraryTab = (page, text = `Library: ${page}`) => `<a class="frx-link" href="index.php#!/${esc(libraryHref(page))}" target="_blank" rel="noopener" title="Opens the Library in a new tab">${esc(text)}</a>`;
  const storySteps = (steps) => steps.flatMap((s) => (Array.isArray(s) ? Array(s[1]).fill(s[0]) : [s]));
  const storyNote = (s) => s[0] === '(';
  const STORY_DIRS = { N: 'North', S: 'South', E: 'East', W: 'West' };
  const storyStepText = (s) => (s === '(!' ? 'a special action' : s[0] === '=' ? s.slice(1).split('|')[0] : s[0] === '(' ? s.slice(1) : STORY_DIRS[s]);
  const sameWords = (s) => String(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const storyDir = (words) => ((/^(?:go )?(north|south|east|west)$/.exec(words) || [])[1] || '').slice(0, 1).toUpperCase();
  const storyKey = (url) => {
    const q = new URLSearchParams(String(url).split('?')[1] || '');
    return q.get('start') ? 'start' : `${q.get('page') || ''}.${q.get('from') || ''}.${q.get('option') || ''}`;
  };
  const storyHref = (libPage) => {
    const id = Object.keys(ADVENTURES).find((k) => ADVENTURES[k].lib === libPage);
    return id ? `storylaunch.php?id=${id}` : '';
  };
  const storyItemLink = (href, itemId, text) => `<a class="frx-link" href="${esc(href)}" data-frx-story-want="${Number(itemId) || 0}" title="The adventure's page">${text}</a>`;
  let storyWant = null; // { story, item, at }
  const storyWanted = (story) => {
    const w = storyWant && storyWant.story === Number(story) && Date.now() - storyWant.at < 30000 ? storyWant.item : 0;
    if (w) storyWant = null;
    return w;
  };
  function storyStep(page) {
    const idEl = page.querySelector('#storyid');
    const choices = [...page.querySelectorAll('.list-block a[href^="story.php"]')].map((a) => {
      const t = (a.querySelector('.item-title') || a).cloneNode(true);
      const reached = /already reached this ending/i.test(t.textContent);
      t.querySelectorAll('br, br ~ *').forEach((x) => x.remove());
      const text = t.textContent.replace(/\s+/g, ' ').trim();
      return { a, li: a.closest('li'), text, reached, words: sameWords(text), key: storyKey(a.getAttribute('href')) };
    }).filter((c) => c.key !== 'start');
    return { id: Number(idEl ? idEl.textContent : pageQuery(page).id) || 0, key: storyKey(pageUrl(page)), choices };
  }
  const bareWords = (words) => words.split(' ').filter((w) => !['the', 'a', 'an'].includes(w)).map((w) => (w === 'fwd' ? 'forward' : w)).join(' ');
  function storyChoice(step, want) {
    const one = (list) => (list.length === 1 ? list[0] : null);
    if (want[0] !== '=') return one(step.choices.filter((c) => storyDir(c.words) === want));
    const names = want.slice(1).split('|').map(sameWords);
    const same = step.choices.filter((c) => names.includes(c.words));
    if (same.length) return one(same);
    const bare = names.map(bareWords).filter(Boolean);
    const near = step.choices.filter((c) => bare.includes(bareWords(c.words)));
    if (near.length) return one(near);
    const within = (few, many) => {
      const left = few.split(' ');
      const extra = many.split(' ').filter((w) => (w === left[0] ? !left.shift() : true));
      return !left.length && !extra.some((w) => ['not', 'no', 'dont', 'never', 'stop', 'refuse', 'decline', 'without', 'instead'].includes(w));
    };
    return one(step.choices.filter((c) => bare.some((b) => within(b, bareWords(c.words)))));
  }
  const storyLoose = (choice, want) => want[0] === '=' && !want.slice(1).split('|').some((w) => bareWords(sameWords(w)) === bareWords(choice.words));
  const PLACE_PAGES = { explore: 'area.php', fish: 'fishing.php', mine: 'mining.php' };
  const KIND_PAGES = { explore: 'explore.php', fish: 'fish.php', mine: 'mine.php' };
  const KIND_OF_SKILL = { Exploring: 'explore', Fishing: 'fish', Mining: 'mine' };
  function placeHref(name, kind) {
    const k = kind && PLACES[kind] && PLACES[kind][name] ? kind : Object.keys(PLACES).find((x) => PLACES[x][name]);
    const listSeen = k && Object.values(places).some((h) => h.startsWith(`${PLACE_PAGES[k]}?`));
    if (listSeen && !places[name]) return `location.php?type=${TYPE_OF_KIND[k]}&id=${PLACES[k][name]}`;
    if (k) return `${PLACE_PAGES[k]}?id=${PLACES[k][name]}`;
    if (places[name]) return places[name];
    if (GAME_PAGES[name]) return GAME_PAGES[name];
    const u = unlockOf(name);
    const skill = u && ((u[0] || '').match(/^(Exploring|Fishing|Mining) level/) || [])[1];
    return KIND_PAGES[kind || KIND_OF_SKILL[skill] || (MINES[name] ? 'mine' : '')] || '';
  }
  function unlockLink(name, text = esc(name), kind = '') {
    const u = unlockOf(name);
    const href = placeHref(name, kind);
    const tip = u ? `How to unlock: ${u[0] || `see the Library (${u[1]})`}` : '';
    if (href) return `<a class="frx-link" href="${esc(href)}"${tip ? ` title="${esc(tip)}"` : ''}>${text}</a>`;
    if (!u) return text;
    return `<a class="frx-link" href="${esc(libraryHref(u[1]))}" title="${esc(`${tip} (Library: ${u[1]})`)}">${text}</a>`;
  }
  let minePicks = store.get('mine.picks', {});
  const mineTools = () => {
    const out = Object.fromEntries(Object.entries(MINES).map(([n, m]) => [n, { ...m }]));
    for (const [n, id] of Object.entries(minePicks)) out[n] = { ...(out[n] || {}), pick: id };
    return out;
  };
  function watchPickaxePages() {
    for (const p of pages('item')) {
      if (p.frxPickRead || p.classList.contains('page-on-left')) continue;
      const id = Number(pageQuery(p).id) || 0;
      const content = p.querySelector('.page-content');
      if (!id || !content || !content.textContent.trim()) continue;
      p.frxPickRead = true;
      const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const m = n.textContent.match(/can be used to mine at (.+?)\s*\.?\s*$/i);
        const ours = m && n.parentElement.closest('[class*="frx-"]');
        if (!m || (ours && content.contains(ours))) continue;
        const mine = m[1].trim();
        if (minePicks[mine] !== id) { minePicks = { ...minePicks, [mine]: id }; store.set('mine.picks', minePicks); }
        break;
      }
    }
  }
  debugInfo(111, 'Pickaxes read from their item pages', () => Object.entries(minePicks).map(([n, id]) => `${n}: ${itemName(id)} (${id})`).join(', ') || 'none');
  function miningUse(id) {
    const all = Object.entries(mineTools());
    const list = (key) => all.filter(([, m]) => m[key] === id).map(([name]) => placeLink(name));
    const digs = list('pick');
    const lights = list('lantern');
    if (digs.length) return `Mining in ${andList(digs)} (one per tile)`;
    if (lights.length) return `Auto-Excavation in ${andList(lights)}`;
    return MINING_TOOLS[id] ? `Mining: ${esc(MINING_TOOLS[id])}` : '';
  }
  function placeLink(name, kind = '') {
    const n = name.replace(/ Exploring$/, '');
    const k = n !== name ? 'explore' : kind;
    return buddyName(unlockLink(n, esc(n), k), k || 'place', n);
  }
  function buddyPath(kind, name) {
    if (!name) return '';
    if (kind === 'quest') return `q/${BUDDY_PAGES.quest[name] || buddySlug(name)}/`;
    if (kind === 'pet' || kind === 'townsfolk') return BUDDY_PAGES[kind][name] ? `${kind === 'pet' ? 'p' : 't'}/${BUDDY_PAGES[kind][name]}/` : '';
    const pl = BUDDY_PAGES.place;
    const k = pl[kind] && pl[kind][name] ? kind : Object.keys(pl).find((x) => pl[x][name]);
    return k ? `l/${pl[k][name]}/` : '';
  }
  function buddyArrow(kind, name) {
    const path = isOn('buddy') && opt('buddy', 'arrows') ? buddyPath(kind, name) : ''; // the buddy.farm Links feature
    return path ? `<a class="frx-bf" href="https://buddy.farm/${esc(path)}" target="_blank" rel="noopener" title="${esc(name)} on buddy.farm"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : '';
  }
  const buddyName = (html, kind, name) => {
    const arrow = buddyArrow(kind, name);
    return arrow ? `<span class="frx-bf-name">${html}${arrow}</span>` : html;
  };
  function buddyMore(page, kind, name) {
    const path = buddyPath(kind, name);
    if (!path) return;
    const lib = LIBRARY_PAGES[name];
    moreNote(page, [lib ? `<a class="frx-link" href="${esc(libraryHref(lib))}" title="${esc(name)} in the Library">Library</a>` : '',
      `<a class="frx-link" href="https://buddy.farm/${esc(path)}" target="_blank" rel="noopener" title="${esc(name)} on buddy.farm">buddy.farm</a>`]);
  }
  function moreNote(page, links) {
    const content = page && page.querySelector('.page-content');
    const list = links.filter(Boolean);
    noteAt(content, 'frx-more', content, 'append', list.length ? `More: ${list.join(SEP)}` : '');
  }
  const responseListeners = [];
  const repliesSeen = {}; // game action (worker.php?go=...) -> when a reply was last seen through jQuery, this session
  debugInfo(180, 'Game replies seen this session', () => Object.entries(repliesSeen).sort((a, b) => b[1] - a[1])
    .map(([go, at]) => `${go} ${Math.round((Date.now() - at) / 1000)} s ago`).join(', ') || 'none');
  const onGameResponse = (match, fn) => responseListeners.push({ match, fn: ownFn(fn) });
  let watchingReplies = false;
  function watchGameResponses() {
    const jq = window.jQuery;
    if (watchingReplies || !jq) return;
    watchingReplies = true;
    jq(document).on('ajaxComplete.frx', (e, xhr, settings) => {
      const url = (settings && settings.url) || '';
      const go = (url.match(/[?&]go=([a-z_]+)/i) || [])[1];
      if (go) repliesSeen[go] = Date.now(); // for the Debug report's game hooks
      for (const l of responseListeners) {
        if (!l.match.test(url)) continue;
        try { l.fn((xhr && xhr.responseText) || '', url); } catch (err) { problem(err, 'Reading a game reply failed'); }
      }
    });
  }
  const noteReply = (url, note) => {
    const u = new URL(url, location.origin);
    ['cachebuster', 'pagewidth'].forEach((k) => u.searchParams.delete(k));
    logPush('debug.replies', { at: Date.now(), page: u.pathname.replace(/^\//, '') + u.search, note }, 20);
  };
  function gameHooks() {
    const out = [];
    const has = (label, ok, note = '') => out.push([label, ok ? 'ok' : 'MISSING', note]);
    const $j = window.jQuery;
    has('jQuery (game replies)', !!$j, $j && $j.fn ? `version ${$j.fn.jquery}` : '');
    has('Framework7 router (mainView)', !!(window.mainView && window.mainView.router));
    has('Game alerts and questions (myApp)', !!(window.myApp && window.myApp.alert && window.myApp.actions));
    has('luxon (meal timers)', !!window.luxon);
    const panel = document.querySelector('#meal-picker-content');
    const tiles = panel ? panel.querySelectorAll('.quick-meal-item .usemealbtn[data-id][data-onhand]').length : 0;
    out.push(['Quick Meals panel', panel ? (tiles ? 'ok' : 'not seen') : 'MISSING',
      panel ? (tiles ? `${tiles} meals; uses lines: ${panel.querySelectorAll('.quick-meal-uses').length}` : 'not loaded yet: open Quick Meals') : '']);
    const open = [...document.querySelectorAll('.page[data-page]')];
    const lists = open.reduce((n, p) => n + p.querySelectorAll('select option[data-name][data-amt]').length, 0);
    out.push(['Pick lists with counts (data-name, data-amt)', lists ? 'ok' : 'not seen', lists ? `${lists} options on open pages` : 'open the farm, a mill or a Temple chain']);
    const rows = open.reduce((n, p) => n + shopRows(p).length, 0);
    out.push(['Shop rows (item, price)', rows ? 'ok' : 'not seen', rows ? `${rows} rows on open pages` : 'open a shop']);
    for (const [go, what] of [['openitem', 'opening containers'], ['drinklm', 'Arnold Palmer / Lemonade'],
      ['get_quick_meal_display', 'Quick Meals panel'], ['usemultitem', 'eating a meal'], ['harvestall', 'Harvest All, fetch since 2026-11-18'],
      ['explore', 'exploring, for counts and Craftworks'], ['fishcaught', 'a catch, for counts'], ['castnet', 'a net, for counts'],
      ['craftitem', 'crafting, for mastery'], ['pausecw', 'pausing a Craftworks item'], ['playcw', 'resuming a Craftworks item'],
      ['sellitem', 'selling (the Toolkit\'s Sell Unlocked Fish sends it too)'], ['collectquest', 'collecting a Help Request'], ['useitem', 'using an item']]) {
      out.push([`Reply: ${go} (${what})`, repliesSeen[go] ? 'ok' : 'not seen', repliesSeen[go] ? `through jQuery, ${ago(repliesSeen[go])}` : 'not this session']);
    }
    return out;
  }
  const hudPresent = () => typeof window.toggleHudStatus === 'function' || !!document.getElementById('frpg-hud-toggle');
  const INV_GAP = 3 * 1000;
  const ACTION_GAP = INV_GAP;
  let inv = store.get('inventory', { at: 0, cap: 0, counts: {}, estimated: false });
  if (!inv.all) inv = { at: 0, cap: inv.cap || 0, counts: {}, estimated: false, all: true }; // older copies held crops only
  const invListeners = [];
  const onInventoryChange = (fn) => invListeners.push(ownFn(fn));
  const invState = () => inv;
  const invUnseenHtml = () => (inv.at ? '' : `<div class="frx-sub">Reading your inventory… (or ${gameLink('Inventory', '', 'open it')})</div>`);
  const invCount = (id) => (inv.at ? inv.counts[id] || 0 : undefined);
  const invCountByName = (name) => {
    if (!inv.at) return undefined;
    const id = ITEM_BY_NAME[name] || (inv.names || {})[name];
    if (id) return inv.counts[id] || 0;
    return inv.names ? 0 : undefined; // an older copy without names can't tell
  };
  function saveInventory() {
    store.set('inventory', inv);
    noteMuseum(Object.keys(inv.counts).filter((id) => inv.counts[id] > 0).map(Number));
    keepScroll(() => tellAll(invListeners));
  }
  const MUSEUM_SET = new Set(MUSEUM);
  let museum = store.get('museum', null); // { at: when the Museum page was last read, ids: [item ids] }
  let museumIds = new Set(museum ? museum.ids : []);
  let museumTried = 0;
  debugInfo(40, 'Museum', () => (museum ? `${museum.ids.length} items collected, page read ${ago(museum.at)} (kept current since)` : 'not read yet'));
  const museumListeners = [];
  const onMuseumChange = (fn) => museumListeners.push(ownFn(fn));
  const museumHas = (id) => (museum ? museumIds.has(Number(id)) : undefined);
  const museumIdsOf = (root) => [...root.querySelectorAll('a[href^="item.php?id="]')]
    .map(hrefId).filter((id) => MUSEUM_SET.has(id));
  function noteMuseum(ids, whole = false) {
    if (!museum && !whole) return;
    const next = new Set(whole ? [] : museumIds);
    ids.filter((id) => MUSEUM_SET.has(id)).forEach((id) => next.add(id));
    if (!whole && next.size === museumIds.size) return;
    museum = { at: whole ? Date.now() : museum.at, ids: [...next] };
    museumIds = next;
    store.set('museum', museum);
    keepScroll(() => tellAll(museumListeners));
  }
  function watchMuseum() {
    for (const p of pages('museum')) {
      if (p.frxMuseumRead || p.classList.contains('page-on-left')) continue;
      const ids = museumIdsOf(p);
      if (!ids.length) continue;
      p.frxMuseumRead = true;
      noteMuseum(ids, true);
    }
  }
  function needMuseum() {
    if (museum || Date.now() - museumTried < 36e5) return;
    museumTried = Date.now();
    fetchPage('museum.php', 'your Museum, read once (kept current from then on)')
      .then((doc) => { const ids = museumIdsOf(doc); if (ids.length) noteMuseum(ids, true); })
      .catch((e) => problem(e, 'Reading your Museum failed'));
  }
  function parseInventory(root) {
    const counts = {};
    const names = {};
    for (const a of root.querySelectorAll('.list-block li a[href*="item.php?id="]')) {
      const id = hrefId(a);
      const after = a.querySelector('.item-after');
      if (id && after) counts[id] = toCount(after.textContent);
      if (id && rowName(a)) names[rowName(a)] = id;
      if (id) notInData('item', id, rowName(a), 'your inventory'); // for the Debug report: an item the data doesn't have
    }
    if (!Object.keys(counts).length) return false;
    for (const [id, why] of Object.entries(replyKept)) {
      const had = inv.counts[id] || 0;
      const game = counts[id] || 0;
      if (inv.at && had !== game) logPush('debug.counts', { at: Date.now(), item: itemName(id) || `item ${id}`, had, game, why }, 40);
    }
    replyKept = {};
    const cap = toCount((root.textContent.match(/cannot have more than ([\d,]+)/i) || [])[1] || '');
    inv = { at: Date.now(), cap: cap || inv.cap, counts, names, estimated: false, all: true };
    saveInventory();
    return true;
  }
  let replyKept = {}; // item id -> the reply that changed its count since the last full read (addToInventory)
  let invReading = null;
  let invLastTry = 0;
  let invQueued = null;
  function readInventory(why, gap = INV_GAP) {
    if (invReading) return true; // one is on its way
    const wait = gap - (Date.now() - invLastTry);
    if (wait > 0) {
      if (!invQueued) invQueued = setTimeout(() => { invQueued = null; readInventory(`${why} (a moment after the last read)`); }, wait);
      return true;
    }
    fetchInventory(why);
    return true;
  }
  function fetchInventory(why) {
    invLastTry = Date.now();
    invReading = fetchPage('inventory.php', `item counts, ${why}`)
      .then((doc) => parseInventory(doc.body))
      .catch((e) => problem(e, 'Reading your inventory failed'))
      .finally(() => { invReading = null; });
    return invReading;
  }
  let readBatch = null; // { why } while a batchAction runs: reads after each step wait for its end
  const readAfterAction = (why) => {
    if (readBatch) { readBatch.why = why; return; }
    afterAction('inventory', () => (invReading || Promise.resolve()).then(() => fetchInventory(why)));
  };
  async function batchAction(fn) {
    if (readBatch) return fn();
    readBatch = { why: '' };
    try { return await fn(); } finally {
      const { why } = readBatch;
      readBatch = null;
      if (why) readAfterAction(why);
    }
  }
  let mailItem = 0;
  const collectingMail = () => mailItem;
  async function collectMailRows(ids, itemId, redraw) {
    if (mailItem) return;
    mailItem = Number(itemId);
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const rowOf = (rid) => document.querySelector(`.view-main .page[data-page="postoffice"] #mailboxul li[data-id="${CSS.escape(rid)}"]`);
    try {
      redraw();
      await batchAction(async () => {
        for (const rid of ids) {
          const row = rowOf(rid);
          if (!row) continue; // already collected
          actionLog(`Mailbox: collect ${itemName(itemId)} (row ${rid})`);
          row.click();
          let waited = 0;
          while (rowOf(rid) && waited < 8000) { await wait(50); waited += 50; } // looks at the page only
          if (rowOf(rid)) { actionLog('Mailbox: a row is still there after 8 s; stopped'); break; }
          await wait(200);
        }
      });
    } finally {
      mailItem = 0;
      redraw();
    }
  }
  function countHtml(id, add = 0) {
    return countOfHtml(invCount(id), add);
  }
  function capClass(id, add = 0) {
    const n = invCount(id);
    const cap = inv.cap;
    if (n === undefined || !cap) return '';
    return (add > 0 ? n + add > cap : n >= cap) ? ' is-max' : '';
  }
  function capRoom(id, each) {
    const n = invCount(id);
    if (n === undefined || !inv.cap || !(each > 0)) return undefined;
    return Math.max(0, Math.floor((inv.cap - n) / each));
  }
  function fillAmount(boxes, n) {
    for (const box of boxes) {
      box.value = n;
      box.dispatchEvent(new Event('input', { bubbles: true }));
      box.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }
  const COUNT_LAYOUTS = { B: 'tiles', D: 'list', E: 'pictures' };
  const COUNT_CHOICES = {
    wide: [['B', 'Tiles (picture, name, count)'], ['D', 'List (two columns)']],
    phone: [['E', 'Pictures (picture and count; names in tooltips)'], ['D', 'List (two columns)']],
  };
  const COUNT_SIZES = [['xs', 'Extra small'], ['s', 'Small'], ['l', 'Large'], ['xl', 'Extra large']];
  const countSizeClass = (size) => (['xs', 'l', 'xl'].includes(size) ? ` frx-sz-${size}` : '');
  const countLayout = (featureId) => COUNT_LAYOUTS[isPhone() ? opt(featureId, 'phone') : opt(featureId, 'wide')] || 'tiles';
  const setCountSize = (el, size, on = true) => ['xs', 'l', 'xl'].forEach((s) => el.classList.toggle(`frx-sz-${s}`, on && size === s));
  function itemCountsHtml(items, layout) {
    return items.map(([id, name, img, add = 0, act = '']) => {
      const max = capClass(id, add);
      const count = countHtml(id) || '<span class="frx-ic-none">not read yet</span>';
      const pic = `<img src="${esc(itemImg(img))}" alt="${esc(name)}">`;
      const cls = { tiles: 'frx-ic-tile', list: 'frx-ic-row' }[layout] || 'frx-ic-pic';
      const ev = eventsOn('counts') ? eventItem(id) : null;
      const inner = `${pic}${layout === 'pictures' ? '' : `<span class="frx-ic-name">${esc(name)}</span>`}${count}${eventMark(ev, layout !== 'pictures')}`;
      const tip = ev ? `${name}\n${eventTip(ev)}` : name;
      return act ? `<div class="${cls}${max} frx-ic-has-act"><a class="frx-ic-link" href="item.php?id=${Number(id)}" title="${esc(tip)}">${inner}</a>${act}</div>`
        : `<a class="${cls}${max}" href="item.php?id=${Number(id)}" title="${esc(tip)}">${inner}</a>`;
    }).join('');
  }
  function countsCardHtml(items, layout, title = 'Things found here', action = '', cog = '', size = 's') {
    const sz = countSizeClass(size);
    if (layout === 'pictures') {
      return `<div class="card frx-ic-card frx-ic-compact${sz}" title="${esc(title)}"><div class="frx-ic-pictures"><span class="frx-ic-head">${TAG}${cog}</span>${itemCountsHtml(items, layout)}</div>`
        + `${action ? `<div class="frx-ic-action">${action}</div>` : ''}</div>`;
    }
    return `<div class="content-block-title frx-ic-title">${TAG}${esc(title)}${cog}${action ? `<span class="frx-ic-action">${action}</span>` : ''}</div>`
      + `<div class="card frx-ic-card${sz}"><div class="frx-ic-${layout}">${itemCountsHtml(items, layout)}</div></div>`;
  }
  const optionsCog = (featureId, keys, title) => `<a href="javascript:;" class="frx-cog frx-opt-cog" data-frx-opts="${esc(featureId)}" data-frx-keys="${esc(keys.join(' '))}" data-frx-title="${esc(title)}" title="${esc(title)} settings"><i class="fa-solid fa-gear"></i></a>`;
  function optionsBox(featureId, keys, title) {
    const f = FEATURES.find((x) => x.id === featureId);
    if (!f) return;
    const opts = keys.map((k) => (f.options || []).find((o) => o.key === k)).filter(Boolean);
    toolkitBox(title, () => opts.map((o) => (o.choices
      ? `<div class="frx-box-line">${esc(o.label)}</div>${boxPick(o.key, o.choices, opt(featureId, o.key))}`
      : boxSwitch(o.key, o.label, opt(featureId, o.key)))).join(''), (el) => {
      const o = opts.find((x) => x.key === el.dataset.frxBox);
      if (!o) return;
      setOpt(featureId, o.key, o.choices ? el.dataset.v : el.dataset.v === '1');
      optionsChanged(); // every feature redraws, notes of what they drew cleared
    });
  }
  onTapped('.frx-opt-cog', (cog) => optionsBox(cog.dataset.frxOpts, cog.dataset.frxKeys.split(' '), cog.dataset.frxTitle));
  function optionChip(featureId, key, label, { cls = '', tip = '', check = false } = {}) {
    const on = !!opt(featureId, key);
    return `<a href="javascript:;" class="frx-chip frx-toggle frx-opt-chip${cls ? ` ${cls}` : ''}${on ? ' is-on' : ''}" role="switch" aria-checked="${on}"`
      + ` data-frx-for-feature="${esc(featureId)}" data-frx-option="${esc(key)}"${tip ? ` title="${esc(tip)}"` : ''}>${check && on ? '<i class="fa-solid fa-check"></i> ' : ''}${esc(label)}</a>`;
  }
  onTapped('.frx-opt-chip', (el) => {
    const { frxForFeature: id, frxOption: key } = el.dataset;
    setOpt(id, key, !opt(id, key));
    const f = FEATURES.find((x) => x.id === id);
    if (f && f.optionTapped) keepScroll(() => runFeature(f, 'optionTapped'));
    else optionsChanged();
  });
  const POPUP_SIZES = [['game', 'The game\'s size'], ['fit', 'Fit the list'], ['max', 'Max']];
  function sizePopup(popup, how, cog) {
    const floats = matchMedia('(min-width: 630px) and (min-height: 630px)').matches; // the game's own rule (Framework7)
    const bar = popup.querySelector('.navbar-inner');
    placeHtml(popup, 'frx-popup-cog', floats ? bar : null, 'append', cog, 'span');
    const list = popup.querySelector('.page-content ul');
    let h = 0;
    if (floats && how !== 'game' && list) {
      const most = innerHeight - 48;
      const pc = list.closest('.page-content');
      const need = Math.ceil(list.getBoundingClientRect().bottom + pc.scrollTop - popup.getBoundingClientRect().top) + 1;
      h = how === 'max' ? most : Math.min(most, need);
    }
    const css = h ? [`${h}px`, `${-h / 2}px`] : ['', ''];
    if (popup.style.height !== css[0]) [popup.style.height, popup.style.marginTop] = css;
  }
  const producedOn = (pageFile) => [...new Set(Object.entries(PRODUCED)
    .filter(([, rows]) => rows.some((r) => r[1] === pageFile)).map(([id]) => Number(id)))];
  function countsShownOn(page, names) {
    const root = page.querySelector('.page-content') || page;
    const parts = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.parentElement.closest('[class*="frx-"]') || !root.contains(n.parentElement.closest('[class*="frx-"]'))) parts.push(n.textContent);
    }
    let text = parts.join(' ').replace(/\s+/g, ' ');
    const shown = new Set();
    for (const name of [...names].sort((a, b) => b.length - a.length)) {
      const n = `\\b${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:e?s)?\\b`;
      const re = new RegExp(`(\\d[\\d,]*\\s+)?${n}([^.]{0,60}?)\\binventory\\b:?\\s*(\\d[\\d,]*)?`, 'gi');
      if (![...text.matchAll(re)].some((m) => m[1] || m[3] || /\d/.test(m[2]))) continue;
      shown.add(name);
      text = text.replace(new RegExp(n, 'gi'), '#');
    }
    return shown;
  }
  const countsWaitHtml = (text) => `<div class="card frx-ic-card"><div class="frx-ic-wait">${TAG}${esc(text)}</div></div>`;
  function countOfHtml(n, add = 0) {
    if (n === undefined) return '';
    const cap = inv.cap;
    const at = (x) => (cap && x >= cap ? ' is-max' : '');
    if (!(add > 0) || add === 1) return `<b class="frx-count${at(n)}">${num(n)}${cap ? ` / ${num(cap)}` : ''}</b>`;
    const after = n + add;
    const over = cap ? Math.max(0, after - Math.max(n, cap)) : 0;
    return `<b class="frx-count"><span class="${at(n).trim()}">${num(n)}</span> → <span class="${at(after).trim()}">${num(after)}</span>${cap ? ` / ${num(cap)}` : ''}</b>`
      + (over ? `${SEP}<span class="frx-count-over"><i class="fa-solid fa-triangle-exclamation"></i> ${num(over)} would go over your cap</span>` : '');
  }
  function afterHtml(id, add) {
    const n = invCount(id);
    const cap = inv.cap;
    if (n === undefined || !cap) return '';
    return `<b class="frx-count${n + add > cap ? ' is-max' : ''}">${num(n + add)} / ${num(cap)}</b>`;
  }
  const invBusy = () => (invReading ? 'a read is on its way' : invQueued ? 'one read waiting a moment' : 'none');
  debugInfo(20, 'Inventory', () => (inv.at
    ? `${Object.keys(inv.counts).length} items, cap ${inv.cap}, read ${ago(inv.at)}${inv.estimated ? ', old estimated copy (read again on next use)' : ''}`
      + `; last change: ${inv.lastWhy || 'a read'}; pending: ${invBusy()}`
    : `not read; pending: ${invBusy()}`));
  let lastReplyKept = 0; // when a game reply last changed your counts (addToInventory)
  let invLastPage = { addr: '', at: 0 };
  function invForPage(page, why) {
    if (!page || page.frxInvAsked) return;
    page.frxInvAsked = true;
    const addr = `${page.dataset.page}?${new URLSearchParams(pageQuery(page)).toString()}`;
    const again = addr === invLastPage.addr && Date.now() - invLastPage.at < 30e3 && lastReplyKept > invLastPage.at;
    invLastPage = { addr, at: Date.now() };
    if (again && inv.at && !inv.estimated) return; // reloaded by the game after an action whose reply we followed
    if (inv.at && !inv.estimated && Date.now() - inv.at < INV_GAP) return; // just read: still current
    if (invQueued) return; // a read is already waiting
    if (playReadAt > Date.now()) return;
    readInventory(why);
  }
  function watchBack() {
    for (const p of document.querySelectorAll('.view-main .page')) {
      if (p.classList.contains('page-on-left')) p.frxWasLeft = true;
      else if (p.frxWasLeft && p.classList.contains('page-on-center')) { p.frxWasLeft = false; p.frxInvAsked = false; }
    }
  }
  function setCount(id, n) {
    if (!inv.at || !id || !Number.isFinite(n)) return;
    if (replyKept[id] !== undefined && (inv.counts[id] || 0) !== n) {
      logPush('debug.counts', { at: Date.now(), item: itemName(id) || `item ${id}`, had: inv.counts[id] || 0, game: n, why: replyKept[id] }, 40);
    }
    delete replyKept[id];
    if ((inv.counts[id] || 0) === n) return;
    inv.counts[id] = n;
    saveInventory();
  }
  function addToInventory(amounts, exact = {}, withCraftworks = false, why = '', over = {}) {
    if (!inv.at) return;
    lastReplyKept = Date.now(); // a game reply is being followed (invForPage: the page it reloads needn't read)
    let changed = false;
    const gains = {}; // what you got, for mastery (masteryGain): past your cap counts too
    for (const [id, n] of Object.entries(amounts)) {
      if (!n) continue;
      inv.counts[id] = Math.max(0, Math.min(inv.cap || Infinity, (inv.counts[id] || 0) + n));
      if (n > 0) gains[id] = n;
      replyKept[id] = why || 'a game reply';
      changed = true;
    }
    for (const [id, n] of Object.entries(over)) if (n > 0) gains[id] = (gains[id] || 0) + n;
    for (const [id, n] of Object.entries(exact)) {
      if (!Number.isFinite(n) || inv.counts[id] === n) continue;
      inv.counts[id] = n;
      replyKept[id] = why || 'a game reply';
      changed = true;
    }
    if (withCraftworks && craftworksPass([...Object.keys(amounts), ...Object.keys(exact)], gains)) changed = true;
    masteryGain(gains);
    if (!changed) return;
    if (why) inv.lastWhy = `${why}, ${clockText(Date.now(), true)}`;
    saveInventory();
  }
  function watchCounts() {
    const page = newest('inventory');
    if (page && !page.frxInvRead && page.querySelector('.list-block li a[href*="item.php?id="]')) {
      page.frxInvRead = true;
      parseInventory(page);
    }
    for (const p of pages('item')) {
      if (p.frxInvCount || p.classList.contains('page-on-left')) continue;
      const q = pageQuery(p);
      const n = onHandOf(p);
      if (!q.id || n === undefined) continue;
      p.frxInvCount = true;
      notInData('item', q.id, pageTitle(p), 'its item page'); // for the Debug report: an item the data doesn't have
      setCount(String(q.id), n);
    }
    const rowCounts = (pg, rows, why) => {
      const sig = rows.map(([id, n]) => `${id}:${n}`).join(',');
      if (!rows.length || pg.frxRowCounts === sig) return false;
      pg.frxRowCounts = sig;
      addToInventory({}, Object.fromEntries(rows), false, why);
      return true;
    };
    for (const p of pages('workshop')) {
      if (p.classList.contains('page-on-left') || sameAsLast(p, 'rowCounts')) continue;
      const fresh = rowCounts(p, [...p.querySelectorAll('li[data-id]')].map((li) => {
        const s = li.querySelector('.item-title strong span');
        return s && /^\s*\([\d,]+\)\s*$/.test(s.textContent) ? [String(li.dataset.id), toCount(s.textContent)] : null;
      }).filter(Boolean), 'the Workshop page');
      if (!fresh) continue; // the perk's line is only read when the page was drawn again (it's the whole page's text)
      const saver = (p.textContent.match(/resource saver perk is (\d{1,2})%/i) || [])[1];
      if (saver && store.get('workshop.saver', null) !== 1 + Number(saver) / 100) store.set('workshop.saver', 1 + Number(saver) / 100);
    }
    for (const p of pages('locksmith')) {
      if (p.classList.contains('page-on-left')) continue;
      rowCounts(p, [...p.querySelectorAll('.list-block li .item-content')].map((el) => {
        const btn = el.querySelector('.openbtn[data-id]');
        const s = el.querySelector('.item-title strong span');
        return btn && s ? [String(btn.dataset.id), toCount(s.textContent)] : null;
      }).filter(Boolean), 'the Locksmith page');
    }
    for (const p of pages('mailbox')) {
      if (p.classList.contains('page-on-left')) continue;
      rowCounts(p, giveButtons(p).map((b) => {
        const max = b.closest('li') && b.closest('li').querySelector('.max-give[data-num-left]');
        return max ? [String(b.dataset.id), Number(max.dataset.numLeft)] : null;
      }).filter((r) => r && Number.isFinite(r[1])), 'a mailbox');
    }
    for (const p of pages('grapejuicevat')) {
      const said = p.textContent.match(/(?<![\d,])(?<!\/\s?)([\d,]+)\s+([A-Z][\w' -]*?)\s+in inventory/);
      if (!said || !ITEM_BY_NAME[said[2]] || p.frxSaid === said[0]) continue;
      p.frxSaid = said[0];
      setCount(String(ITEM_BY_NAME[said[2]]), toCount(said[1]));
    }
  }
  const mineFloors = () => store.get('mine.floors', {});
  debugInfo(130, 'Mine floors seen', () => Object.keys(mineFloors()).length);
  function saveMineFloor(id, floor) {
    const all = mineFloors();
    if (id && Number.isFinite(floor) && all[id] !== floor) store.set('mine.floors', { ...all, [id]: floor });
  }
  const templeTiers = () => store.get('temple.tiers', {});
  debugInfo(90, 'Temple chains seen', () => Object.keys(templeTiers()).length);
  function templeChain(page) {
    const said = ((page.querySelector('#img') || page).textContent.match(/([\d,]+)\s*Sacrificed\b/) || [])[1];
    const done = said ? toCount(said) : NaN;
    const title = page.querySelector('.content-block-title.sacrifice-rewards');
    const card = underTitle(title, '.card');
    const tiers = card ? [...card.querySelectorAll('.card-content-inner > .row > .col-30')]
      .map((c) => toCount((c.querySelector('span') || c).textContent)).filter((n) => n > 0) : [];
    const id = pageQuery(page).id;
    const option = page.querySelector('select.loadid option[selected], select.loadid option[data-amt]');
    const have = option ? toCount(option.dataset.amt) : undefined;
    return { id, done, tiers, have };
  }
  function watchProgress() {
    for (const p of pages('mine')) {
      for (const li of p.querySelectorAll('.list-block li')) {
        const m = (li.querySelector('.item-after') || {}).textContent;
        const floor = m && m.match(/Floor\s+([\d,]+)/i);
        const a = li.querySelector('a[href*="mining.php?id="]');
        if (floor && a) saveMineFloor(hrefId(a), toCount(floor[1]));
      }
    }
    for (const p of pages('mining')) {
      const a = p.querySelector('a[href*="rewards.php?type=Mining"]');
      const label = [...p.querySelectorAll('span')].find((s) => s.textContent.trim() === 'Current Floor');
      const strong = label && label.parentElement.querySelector('strong');
      if (a && strong) saveMineFloor(hrefId(a), toCount(strong.textContent));
    }
    for (const p of pages('templeitem')) {
      const { id, tiers } = templeChain(p); // its item count goes into your inventory with every pick list's (noteListCounts)
      const all = templeTiers();
      if (id && tiers.length && JSON.stringify(all[id]) !== JSON.stringify(tiers)) store.set('temple.tiers', { ...all, [id]: tiers });
    }
  }
  function onHandOf(page) {
    const first = page.querySelector('.list-block');
    const m = first && first.textContent.match(/([\d,]+)\s*on hand/i);
    return m ? toCount(m[1]) : undefined;
  }
  onGameResponse(/(^|\/)inventory\.php(\?|$)/, (text, url) => {
    if (parseInventory(new DOMParser().parseFromString(text, 'text/html').body)) noteReply(url, 'item counts from an inventory refresh');
  });
  const LOOK_EVERY = 250;
  const HARVEST_LOOKS = 40;
  const VAT_LOOKS = 160;
  const plotCrop = (p) => (SEEDS[p.dataset.itemId] || [])[0] || invIdByName((p.getAttribute('alt') || '').trim()) || 0;
  function noteHarvest(target) {
    const page = target.closest('.page');
    const all = !target.matches('img.cropitem');
    const plots = all ? [...page.querySelectorAll('img.cropitem.harvest')] : [target];
    const ready = plots.filter((p) => p.classList.contains('harvest')).map((p) => ({ pb: p.dataset.pb, crop: plotCrop(p) }));
    if (!ready.length) return;
    let tries = 0;
    const check = () => {
      const farm = newest('xfarm');
      const done = farm && ready.filter((r) => {
        const plot = farm.querySelector(`img.cropitem[data-pb="${r.pb}"]`);
        return !plot || !plot.classList.contains('harvest');
      });
      if (done && done.length) {
        readAfterAction(all ? 'after Harvest All' : 'after a harvest');
        [...new Set(done.map((r) => r.crop))].filter((id) => id && !masteryNone(id))
          .forEach((id, i) => setTimeout(() => readItemMastery(id, 'after harvesting it'), (i + 1) * AFTER_SETTLE));
      } else if (++tries < HARVEST_LOOKS) setTimeout(check, LOOK_EVERY);
    };
    setTimeout(check, LOOK_EVERY);
  }
  function noteVat(page) {
    const select = page.querySelector('select.seedid');
    const o = select && select.options[select.selectedIndex];
    const left = Number((page.querySelector('#gj_left') || {}).textContent);
    if (!o || !seedOf(o) || Number.isNaN(left)) return;
    let tries = 0;
    const check = () => {
      const vat = newest('grapejuicevat');
      const now = vat && Number((vat.querySelector('#gj_left') || {}).textContent);
      if (now < left) readAfterAction('after the Vat');
      else if (++tries < VAT_LOOKS) setTimeout(check, LOOK_EVERY); // you may still be answering the game's question (40 s)
    };
    setTimeout(check, LOOK_EVERY);
  }
  document.addEventListener('click', (e) => {
    if (!e.target.closest || !inv.at) return;
    const harvest = e.target.closest('.page[data-page="xfarm"] .harvestallbtn, .page[data-page="xfarm"] img.cropitem.harvest');
    if (harvest) noteHarvest(harvest);
    const go = e.target.closest('.page[data-page="grapejuicevat"] .grapejuicevatbtn');
    if (go) noteVat(go.closest('.page'));
  }, true);
  const FETCH_SETTLE = 3000;
  const FETCH_AFTER_INPUT = 30000; // a confirm and its "Success!" box can stand between your tap and the request
  let lastInput = 0;
  ['pointerdown', 'keydown'].forEach((t) => document.addEventListener(t, (e) => { if (e.isTrusted) lastInput = Date.now(); }, true));
  const fetchesSeen = {}; // action -> when it was last seen this session, for the Debug report
  debugInfo(23, 'Game actions sent with fetch (read after)', () => Object.entries(fetchesSeen).map(([go, at]) => `${go} ${ago(at)}`).join(', ') || 'none this session');
  function watchGameFetches() {
    if (!window.PerformanceObserver) return;
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          if (e.initiatorType !== 'fetch' || ownFetches.has(e.name)) continue;
          const u = new URL(e.name, location.origin);
          const go = u.origin === location.origin && /\/worker\.php$/.test(u.pathname) && u.searchParams.get('go');
          if (!go || (e.responseStatus && e.responseStatus !== 200)) continue;
          fetchesSeen[go] = Date.now();
          if (inv.at && Date.now() - lastInput < FETCH_AFTER_INPUT) afterAction('inventory', () => (invReading || Promise.resolve()).then(() => fetchInventory(`after ${go}`)), FETCH_SETTLE);
        }
      }).observe({ type: 'resource', buffered: false });
    } catch (e) { problem(e, 'Watching the game\'s fetch actions failed'); }
  }
  watchGameFetches();
  const PLACE_TYPES = { explore: 'explore', fishing: 'fish', mining: 'mine' }; // location.php?type= -> kind
  const TYPE_OF_KIND = { explore: 'explore', fish: 'fishing', mine: 'mining' };
  let placeDropsAll = store.get('place.drops', {});
  const placeDropListeners = [];
  const onPlaceDrops = (fn) => placeDropListeners.push(ownFn(fn));
  const placeDrops = (kind, id) => (placeDropsAll[`${kind}:${id}`] || {}).items || null;
  const placeNameOf = (kind, id) => Object.keys(PLACES[kind] || {}).find((n) => PLACES[kind][n] === Number(id))
    || Object.keys(places).find((n) => {
      const [pg, qs = ''] = places[n].split('?');
      return pg === PLACE_PAGES[kind] && Number(new URLSearchParams(qs).get('id')) === Number(id);
    }) || '';
  const gameMonth = (t = Date.now()) => gameDay(t).slice(0, 7);
  function dropsOf(root) {
    const title = [...root.querySelectorAll('.content-block-title')].find((t) => /Things found here/i.test(t.textContent));
    let card = title && title.nextElementSibling;
    while (card && !card.querySelector('a[href*="item.php?id="]') && !card.classList.contains('content-block-title')) card = card.nextElementSibling;
    if (!card || card.classList.contains('content-block-title')) return null;
    const items = [];
    for (const a of card.querySelectorAll('[class*="col-"] > a[href*="item.php?id="]')) {
      const id = hrefId(a);
      const cell = a.parentElement;
      const shown = [...cell.childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent.trim()).find(Boolean);
      const name = shown || itemName(id);
      if (id) notInData('item', id, shown === '-' ? '' : shown, 'a place\'s "Things found here"'); // for the Debug report
      const img = a.querySelector('img');
      items.push([id, name, img ? img.getAttribute('src') : itemImg((item(id) || {}).img)]);
      const count = [...cell.querySelectorAll('span')].map((s) => s.textContent.match(/^\s*([\d,]+)\s*\/\s*[\d,]+\s*$/)).find(Boolean);
      if (count) setCount(String(id), toCount(count[1]));
    }
    return items;
  }
  function savePlaceDrops(kind, id, items) {
    if (!items || !items.length) return;
    const key = `${kind}:${id}`;
    const old = placeDropsAll[key];
    const skip = old && old.skip && gameMonth(old.at) === gameMonth() ? { skip: old.skip } : {};
    placeDropsAll = { ...placeDropsAll, [key]: { at: Date.now(), items, ...skip } };
    store.set('place.drops', placeDropsAll);
    if (!old || JSON.stringify(old.items) !== JSON.stringify(items)) keepScroll(() => tellAll(placeDropListeners, kind, id));
  }
  function watchPlaceDrops() {
    for (const p of pages('location')) {
      if (p.frxDropsRead || p.classList.contains('page-on-left')) continue;
      const q = pageQuery(p);
      const kind = PLACE_TYPES[q.type];
      const items = kind && q.id ? dropsOf(p) : null;
      if (!items) continue;
      p.frxDropsRead = true;
      savePlaceDrops(kind, Number(q.id), items);
    }
  }
  const dropsTried = {}; // 'explore:7' -> when a background read last went (a failure waits an hour)
  let dropsBusy = false;
  debugInfo(112, 'Place lists saved ("Things found here")', () => Object.entries(placeDropsAll)
    .map(([k, e]) => `${placeNameOf(...k.split(':').map((x, i) => (i ? Number(x) : x))) || k} ${(e.items || []).length} items, read ${ago(e.at)}${(e.skip || []).length ? `, ${e.skip.length} skipped` : ''}`)
    .join('; ') || 'none');
  debugInfo(113, 'Places not unlocked (linked to their info page)', () => Object.entries(PLACES).flatMap(([kind, all]) => {
    const seen = Object.values(places).some((h) => h.startsWith(`${PLACE_PAGES[kind]}?`));
    return seen ? Object.keys(all).filter((n) => !places[n]).map((n) => `${n} (${{ explore: 'exploring', fish: 'fishing', mine: 'mining' }[kind] || kind})`) : [];
  }).join(', ') || 'none (or the Explore, Go Fishing and Mines lists not seen yet)');
  function needPlaceDrops(kind, id, newFind = []) {
    const key = `${kind}:${id}`;
    const saved = placeDropsAll[key];
    const why = !saved ? 'not seen yet' : newFind.length ? 'something new turned up there' : gameDay(saved.at) !== gameDay() ? 'a new day' : '';
    if (!why || dropsBusy || Date.now() - (dropsTried[key] || 0) < (newFind.length ? 60e3 : 36e5)) return;
    dropsTried[key] = Date.now();
    dropsBusy = true;
    const name = placeNameOf(kind, id) || `${kind} ${id}`;
    fetchPage(`location.php?type=${TYPE_OF_KIND[kind]}&id=${id}`, `what ${name} gives (${why})`)
      .then((doc) => {
        savePlaceDrops(kind, id, dropsOf(doc.body));
        const entry = placeDropsAll[key];
        const listed = new Set(((entry || {}).items || []).map((x) => x[0]));
        const skip = newFind.filter((x) => !listed.has(x));
        if (entry && skip.length) {
          placeDropsAll = { ...placeDropsAll, [key]: { ...entry, skip: [...new Set([...(entry.skip || []), ...skip])] } };
          store.set('place.drops', placeDropsAll);
        }
      })
      .catch((e) => problem(e, 'Reading a place\'s info page failed'))
      .finally(() => { dropsBusy = false; });
  }
  const EXPLORE_PAUSE = 10 * 1000;
  let exploreRead = 0;
  let playReadAt = 0; // when the read after play is due (invForPage waits for it)
  debugInfo(21, 'Inventory reads', () => `last started ${invLastTry ? `${Math.round((Date.now() - invLastTry) / 1000)} s ago` : 'never'}; while exploring, fishing or mining: `
    + `counts from each reply, one read ${EXPLORE_PAUSE / 1000} s after your last one; at most one every ${INV_GAP / 1000} s (page opens)`);
  const invIdByName = (name) => ITEM_BY_NAME[name] || (inv.names || {})[name];
  function amountAfter(img) {
    let text = '';
    for (let n = img.nextSibling; n; n = n.nextSibling) {
      if (n.nodeName === 'IMG' || (n.querySelector && n.querySelector('img'))) break;
      text += n.textContent || '';
      const m = text.match(/\(x([\d,]+)\)/);
      if (m) return toCount(m[1]);
    }
    return undefined;
  }
  function findsIn(doc, idOf) {
    const adds = {};
    const exact = {};
    const over = {}; // found at your cap: nothing added, but it counts for mastery (Library, Item Mastery: The Void)
    const ids = [];
    for (const img of doc.querySelectorAll('img[src*="/img/items/"]')) {
      const id = idOf(img);
      if (!id) continue;
      ids.push(id);
      const n = amountAfter(img) ?? 1;
      if (/grayscale/.test(img.getAttribute('style') || '') || img.classList.contains('ifs')) {
        if (inv.cap) exact[id] = inv.cap;
        over[id] = (over[id] || 0) + n;
        continue;
      }
      adds[id] = (adds[id] || 0) + n;
    }
    return { adds, exact, ids, over };
  }
  function exploreFinds(doc) {
    const { adds, exact, ids, over } = findsIn(doc, (img) => invIdByName((img.getAttribute('alt') || '').trim()));
    const countOf = (sel) => { const el = doc.querySelector(sel); return el && el.textContent.trim() ? toCount(el.textContent) : undefined; };
    const setExact = (name, sel) => { const id = invIdByName(name); const n = countOf(sel); if (id && n !== undefined && !Number.isNaN(n)) exact[id] = n; };
    setExact('Apple', '#applecnt');
    setExact('Apple Cider', '#cidercnt');
    const drink = doc.querySelector('#lmtyp');
    if (drink) setExact(drink.textContent.split('(')[0].trim(), '#lmcnt');
    for (const x of Object.keys(exact)) delete adds[x]; // a count the reply states outright wins over its picture
    return { adds, exact, ids, over };
  }
  function afterFinds(kind, url, doc, { adds, exact, ids, over }) {
    const pageName = { fish: 'fishing', mine: 'mining' }[kind] || 'area';
    const page = newest(pageName);
    const fromPage = page && Number(pageQuery(page).id);
    const id = (kind === 'mine' && fromPage) || Number(new URLSearchParams(url.split('?')[1] || '').get('id')) || fromPage;
    if (inv.at) {
      const what = { fish: 'fishing', mine: 'mining' }[kind] || 'exploring';
      addToInventory(adds, exact, true, `${what} reply`, over);
      noteReply(url, `items added from the game's reply: ${Object.values(adds).reduce((a, b) => a + b, 0)}`);
      clearTimeout(exploreRead);
      playReadAt = Date.now() + EXPLORE_PAUSE;
      exploreRead = setTimeout(() => readInventory(`${EXPLORE_PAUSE / 1000} s after ${what}`, ACTION_GAP), EXPLORE_PAUSE);
    }
    const list = id && placeDrops(kind, id);
    if (!list) return;
    const entry = placeDropsAll[`${kind}:${id}`] || {};
    const known = new Set([...list.map((x) => x[0]), ...(entry.skip || [])]);
    const fresh = [...new Set(ids)].filter((x) => !known.has(x) && !askedFor.has(`${kind}:${id}:${x}`));
    if (!fresh.length) return;
    fresh.forEach((x) => askedFor.add(`${kind}:${id}:${x}`));
    needPlaceDrops(kind, id, fresh);
  }
  const askedFor = new Set(); // 'kind:place id:item id' already asked about this session
  onGameResponse(/worker\.php\?.*\bgo=mining_check_cell\b/, (text, url) => {
    let status = '';
    try { status = String((JSON.parse(text) || {}).status || ''); } catch { status = String(text || ''); }
    let qty = 0;
    let name = '';
    if (status.startsWith('itemdeposit|')) [, qty, , name] = status.split('|');
    else if (status.includes('|')) {
      const res = new DOMParser().parseFromString(status, 'text/html').querySelector('#item_result');
      if (res) [, , qty, name] = res.textContent.split('|');
    }
    const id = name && invIdByName(name.trim());
    afterFinds('mine', url, null, { adds: id ? { [id]: toCount(qty) || 1 } : {}, exact: {}, ids: id ? [id] : [], over: {} });
  });
  onGameResponse(/worker\.php\?.*\bgo=(explore|drinklm)\b/, (text, url) => {
    const doc = new DOMParser().parseFromString(text, 'text/html');
    afterFinds('explore', url, doc, exploreFinds(doc));
  });
  let itemByImg = null;
  const idOfImg = (img) => {
    const alt = (img.getAttribute('alt') || '').trim();
    if (alt) return invIdByName(alt);
    if (!itemByImg) itemByImg = Object.fromEntries(Object.entries(ITEMS).map(([id, it]) => [itemImg(it[1]), Number(id)]));
    return itemByImg[(img.getAttribute('src') || '').replace(/^https?:\/\/[^/]+/, '').split('?')[0]];
  };
  function catchFinds(doc) {
    const { adds, exact, ids, over } = findsIn(doc, idOfImg);
    for (const [nameSel, cntSel] of [['#nettyp', '#netcnt'], ['#baitname', '#baitcnt']]) {
      const name = doc.querySelector(nameSel);
      const left = doc.querySelector(cntSel);
      const id = name && invIdByName(name.textContent.trim());
      if (!id || !left || !left.textContent.trim()) continue;
      exact[id] = toCount(left.textContent);
      delete adds[id]; // its own picture, if the reply shows it
    }
    return { adds, exact, ids, over };
  }
  onGameResponse(/worker\.php\?.*\bgo=(fishcaught|castnet)\b/, (text, url) => {
    if (!String(text).trim() || /playing too fast/i.test(text)) return;
    const doc = new DOMParser().parseFromString(text, 'text/html');
    afterFinds('fish', url, doc, catchFinds(doc));
  });
  function replyCounts(re, fn) {
    onGameResponse(re, (text, url) => {
      if (!inv.at) return;
      const r = fn(String(text).trim(), new URLSearchParams(url.split('?')[1] || ''));
      if (!r) return;
      addToInventory(r.adds || {}, r.exact || {}, true, r.why, r.over);
      noteReply(url, r.why);
    });
  }
  const nameId = (name) => invIdByName(String(name || '').trim());
  const numParam = (q, ...keys) => { for (const k of keys) { const n = Number(q.get(k)); if (n > 0) return n; } return 0; };
  function listedItems(doc, over = {}) {
    const adds = {};
    const lost = (id, n) => { if (id && n > 0) over[id] = (over[id] || 0) + n; };
    const rows = [...doc.querySelectorAll('.open-item-rewards li')];
    for (const li of rows) {
      const name = li.querySelector('span');
      const amount = li.querySelector('strong');
      const id = (name && nameId(name.textContent)) || idOfImg(li.querySelector('img') || li);
      const voided = toCount((li.textContent.match(/([\d,]+)\s*voided/i) || [])[1] || '');
      const n = amount ? toCount(amount.textContent) - voided : 0;
      lost(id, voided);
      if (id && n > 0) adds[id] = (adds[id] || 0) + n;
    }
    if (rows.length) return adds;
    for (const img of doc.querySelectorAll('img')) {
      let text = '';
      for (let n = img.nextSibling; n && n.nodeName !== 'IMG' && !(n.querySelector && n.querySelector('img')); n = n.nextSibling) text += n.textContent || '';
      const m = text.match(/^\s*(.*?)\s*\(?[x×]\s?([\d,]+)\)?/);
      const id = idOfImg(img) || (m && nameId(m[1]));
      if (!id) continue;
      const voided = toCount((text.match(/\(([\d,]+) voided\)/i) || [])[1] || '');
      const gone = !m && /voided/i.test(img.getAttribute('title') || '');
      const n = m ? toCount(m[2]) - voided : gone ? 0 : 1;
      lost(id, m ? voided : gone ? 1 : 0);
      if (n > 0) adds[id] = (adds[id] || 0) + n;
    }
    return adds;
  }
  const parse = (html) => new DOMParser().parseFromString(html, 'text/html');
  replyCounts(/worker\.php\?.*\bgo=sellitem\b/, (t, q) => (/^[\d,]+$/.test(t) && numParam(q, 'qty')
    ? { adds: { [q.get('id')]: -numParam(q, 'qty') }, why: 'sold (the game\'s reply)' } : null));
  replyCounts(/worker\.php\?.*\bgo=sellkabobs\b/, (t, q) => (t && t !== 'cannotafford' && nameId('Steak Kabob')
    ? { adds: { [nameId('Steak Kabob')]: -numParam(q, 'amt') }, why: 'Steak Kabobs sold' } : null));
  replyCounts(/worker\.php\?.*\bgo=sellsteaks\b/, (t, q) => (t && t !== 'cannotafford' && nameId('Steak')
    ? { adds: { [nameId('Steak')]: -numParam(q, 'amt') }, why: 'Steaks sold' } : null));
  onGameResponse(/worker\.php\?.*\bgo=sellalluserfish\b/, () => { if (inv.at) readAfterAction('after selling all your fish'); });
  onGameResponse(/worker\.php\?.*\bgo=collectquest\b/, (t) => { if (inv.at && String(t).trim() === 'success') readAfterAction('after finishing a Help Request'); });
  replyCounts(/worker\.php\?.*\bgo=craftitem\b/, (t, q) => {
    const id = q.get('id');
    const qty = numParam(q, 'qty');
    if (t !== 'success' || !RECIPES[id] || !qty) return null;
    const rate = saverRate();
    const room = (inv.cap || Infinity) - (inv.counts[id] || 0);
    const made = Math.max(0, Math.min(room, Math.round(Math.min(qty, room) * rate)));
    const used = Math.round(made / rate);
    const adds = { [id]: made };
    for (const [x, n] of RECIPES[id]) adds[x] = (adds[x] || 0) - n * used;
    return { adds, why: `crafted ${itemName(id)}` };
  });
  replyCounts(/worker\.php\?.*\bgo=useitem\b/, (t, q) => (t === 'success' ? { adds: { [q.get('id')]: -(numParam(q, 'qty', 'amt') || 1) }, why: `used ${itemName(q.get('id'))}` } : null));
  const drinkEat = (word, name, how) => (t, q) => {
    if (!new RegExp(`you ${word}`, 'i').test(t) || !nameId(name)) return null;
    const id = nameId(name);
    return how === 'all' ? { exact: { [id]: 0 }, why: `${name}: all of it` } : { adds: { [id]: -(how === 'one' ? 1 : numParam(q, 'amt')) }, why: `${name} used` };
  };
  replyCounts(/worker\.php\?.*\bgo=eatapple\b/, drinkEat('ate', 'Apple', 'one'));
  replyCounts(/worker\.php\?.*\bgo=eatxapples\b/, drinkEat('ate', 'Apple', 'amt'));
  replyCounts(/worker\.php\?.*\bgo=eatapples\b/, drinkEat('ate', 'Apple', 'all'));
  replyCounts(/worker\.php\?.*\bgo=drinkoj\b/, drinkEat('drank', 'Orange Juice', 'one'));
  replyCounts(/worker\.php\?.*\bgo=drinkxojs\b/, drinkEat('drank', 'Orange Juice', 'amt'));
  replyCounts(/worker\.php\?.*\bgo=drinkojs\b/, drinkEat('drank', 'Orange Juice', 'all'));
  replyCounts(/worker\.php\?.*\bgo=openitem\b/, (t, q) => {
    if (!t || /^(nokey|notenoughkeys)$/i.test(t)) return null;
    const doc = parse(t);
    const over = {};
    const adds = listedItems(doc, over);
    const id = q.get('id');
    const amt = numParam(q, 'amt');
    if (!amt || !doc.querySelector('.open-item-rewards, img')) return null; // not a results box: nothing known opened
    adds[id] = (adds[id] || 0) - amt;
    const key = (CONTAINERS[id] || [])[4];
    if (key) adds[key] = (adds[key] || 0) - amt;
    return { adds, over, why: `opened ${num(amt)} ${itemName(id)}` };
  });
  replyCounts(/worker\.php\?.*\bgo=givemailitem\b/, (t, q) => {
    const left = parse(t).querySelector('#wk__item_max');
    return left && q.get('id') ? { exact: { [q.get('id')]: toCount(left.textContent) }, why: 'given in a mailbox' } : null;
  });
  replyCounts(/worker\.php\?.*\bgo=spinfirst\b/, (t) => {
    const m = parse(t.split('|')[1] || '').body.textContent.split(':')[1]?.match(/^\s*(.*?)\s*\(?[x×]\s?([\d,]+)\)?/);
    const id = m && nameId(m[1] === 'Apples' ? 'Apple' : m[1]);
    return id ? { adds: { [id]: toCount(m[2]) }, why: 'Wheel of Borgen' } : null;
  });
  replyCounts(/worker\.php\?.*\bgo=tossmanyintowell\b/, (t, q) => {
    if (!t || t === 'cannotafford') return null;
    const over = {};
    const adds = listedItems(parse(t), over);
    adds[q.get('id')] = (adds[q.get('id')] || 0) - numParam(q, 'amt');
    return { adds, over, why: 'Wishing Well' };
  });
  replyCounts(/worker\.php\?.*\bgo=collectrew\b/, (t) => {
    if (!t || /no rewards left/i.test(t)) return null;
    const over = {};
    return { adds: listedItems(parse(t), over), over, why: 'rewards claimed' };
  });
  replyCounts(/worker\.php\?.*\bgo=beachball\b/, (t) => {
    const name = (t.match(/<strong>(.*?)<\\?\/strong>/) || [])[1];
    const n = Number((t.match(/class='itemimg'> x(\d+)/) || [])[1]) || 1;
    return nameId(name) ? { adds: { [nameId(name)]: n }, why: 'beach ball' } : null;
  });
  function gameAction(go, params, why) {
    const url = `worker.php?${new URLSearchParams({ go, ...params })}`;
    const at = Date.now();
    return new Promise((resolve, reject) => {
      window.jQuery.ajax({ url, method: 'POST' })
        .done((data) => { logPush('debug.requests', { at, page: url, why, ms: Date.now() - at, ok: true }, 50); resolve(String(data)); })
        .fail((x) => { logPush('debug.requests', { at, page: url, why, ms: Date.now() - at, ok: false }, 50); reject(new Error(`${url}: ${x.status}`)); });
    });
  }
  const actionLog = (note) => logPush('debug.actions', { at: Date.now(), note }, 60);
  function pressAfter(page, sel, ms, why) {
    setTimeout(() => {
      const b = pageShown(page) && page.querySelector(sel);
      if (!b || b.classList.contains('disabled') || b.hasAttribute('disabled')) return;
      actionLog(why);
      b.click();
    }, ms);
  }
  const openPopups = () => [...document.querySelectorAll('.modal.modal-in, .actions-modal.modal-in, .picker-modal.modal-in, .popup.modal-in, .popover.modal-in')]
    .map((m) => `${m.className.split(' ').find((c) => /modal|popup|popover/.test(c))}: "${m.textContent.replace(/\s+/g, ' ').trim().slice(0, 60)}"`).join('; ');
  debugInfo(170, 'Game popups open now', () => openPopups() || 'none');
  debugInfo(171, 'Sell Unlocked Fish', () => (selling ? 'a sale is running now' : 'idle'));
  const askYes = (label) => new Promise((resolve) => {
    const modal = window.myApp.actions([
      { text: label, label: true },
      { text: 'Yes', onClick: () => resolve(true) },
      { text: 'Cancel', color: 'red', onClick: () => resolve(false) },
    ]);
    if (modal && modal.addEventListener) modal.addEventListener('closed', () => resolve(false)); // after Yes: no effect
  });
  async function readPlaceState(kind, id) {
    const doc = await fetchPage(`location.php?type=${TYPE_OF_KIND[kind]}&id=${id}`,
      `locks and counts at ${placeNameOf(kind, id) || `${kind} ${id}`}, for Sell Unlocked Fish`);
    const title = [...doc.querySelectorAll('.content-block-title')].find((t) => /Things found here/i.test(t.textContent));
    let card = title && title.nextElementSibling;
    while (card && !card.querySelector('a[href*="item.php?id="]') && !card.classList.contains('content-block-title')) card = card.nextElementSibling;
    if (!card || card.classList.contains('content-block-title')) throw new Error('no "Things found here" on the info page');
    return [...card.querySelectorAll('[class*="col-"]')].map((cell) => {
      const a = cell.querySelector('a[href*="item.php?id="]');
      const lock = cell.querySelector('[title="Item locked"], [title="Item unlocked"]');
      const have = (cell.textContent.match(/([\d,]+)\s*\/\s*[\d,]+/) || [])[1];
      return a && { id: hrefId(a), name: itemName(hrefId(a)), have: have === undefined ? NaN : toCount(have),
        locked: !lock || lock.getAttribute('title') !== 'Item unlocked' };
    }).filter(Boolean);
  }
  const FISH_SET = new Set(FISH);
  const SELL_TOGETHER = 3; // how many sells go out at once
  let selling = false;
  async function sellPlaceFish(id) {
    const place = placeNameOf('fish', id) || 'this place';
    const t0 = Date.now();
    const step = (note) => actionLog(`Sell Unlocked Fish from ${place}: ${note} (+${Date.now() - t0} ms)`);
    if (selling) { step('tapped while a sale was still running: ignored'); return; }
    selling = true;
    step(`tapped; game popups already open: ${openPopups() || 'none'}`);
    try {
      const all = await readPlaceState('fish', id);
      const rows = all.filter((r) => FISH_SET.has(r.id) && !r.locked && r.have > 0);
      step(`info page read: ${all.map((r) => `${r.name} ${Number.isNaN(r.have) ? '?' : r.have}${r.locked ? ' locked' : ''}${FISH_SET.has(r.id) ? '' : ' (not a fish)'}`).join(', ')}`);
      if (!rows.length) { step('nothing to sell'); window.myApp.alert(`No unlocked fish from ${esc(place)} to sell.`, TOOLKIT); return; }
      step(`question asked; game popups open now: ${openPopups() || 'none'}`);
      const ok = await askYes(`Sell unlocked fish from ${place}? ${rows.map((r) => `${num(r.have)} ${r.name}`).join(', ')}`);
      step(ok ? 'Yes' : 'Cancel (or closed)');
      if (!ok) return;
      let silver = 0;
      const sold = [];
      let stopped = '';
      window.myApp.showIndicator();
      try {
        for (let i = 0; i < rows.length && !stopped; i += SELL_TOGETHER) {
          const group = rows.slice(i, i + SELL_TOGETHER);
          const replies = await Promise.allSettled(group.map((r) => gameAction('sellitem', { id: r.id, qty: r.have }, `Sell Unlocked Fish from ${place}: ${r.name}`)));
          group.forEach((r, n) => {
            const reply = replies[n].status === 'fulfilled' ? replies[n].value.trim() : replies[n].reason.message;
            if (/^[\d,]+$/.test(reply)) { silver += toCount(reply); sold.push(`${num(r.have)} ${r.name}`); } else if (!stopped) stopped = `${r.name}: the game said "${reply}"`;
          });
        }
      } finally {
        window.myApp.hideIndicator();
      }
      step(`done: ${sold.length} of ${rows.length} sold for ${silver} Silver${stopped ? `; stopped at ${stopped}` : ''}`);
      readAfterAction(`after selling fish from ${place}`);
      const said = `${sold.length ? `You sold ${esc(sold.join(', '))} for ${num(silver)} Silver.` : 'Nothing was sold.'}`;
      if (sold.length && !stopped) window.myApp.addNotification({ title: 'Success!', message: said, hold: 5000, closeOnClick: true });
      else window.myApp.alert(`${said}${stopped ? `<br>Stopped at ${esc(stopped)}.` : ''}`, sold.length ? 'Success!' : 'Sorry!');
    } catch (e) {
      step(`failed: ${e.message}`);
      problem(e, 'Selling fish from a place failed');
      window.myApp.alert(`Couldn't sell fish from ${esc(place)}: ${esc(e.message)}. Nothing more was sold.`, 'Sorry!');
    } finally {
      selling = false;
    }
  }
  const sellPlaceFishHtml = (id) => `<a href="javascript:;" class="frx-chip frx-act frx-sell-fish" data-frx-place="${Number(id)}"`
    + ` title="Sells only fish from here that the game shows unlocked; you're asked first">Sell Unlocked Fish from ${esc(placeNameOf('fish', id) || 'here')}</a>`;
  onTapped('.frx-sell-fish', (b) => sellPlaceFish(Number(b.dataset.frxPlace)));
  function craftPlan(id, forId, missing = []) {
    const own = RECIPES[id];
    const goal = RECIPES[forId];
    if (!own || !goal || !inv.at || !inv.cap) return null;
    const have = (x) => invCount(x) || 0;
    const rate = saverRate();
    const short = own.find(([x, q]) => have(x) < q);
    if (short) return { needs: [short[0], short[1] - have(short[0])] };
    const can = Math.min(...own.map(([x, q]) => Math.floor(have(x) / q)));
    const rest = goal.filter(([x]) => x !== Number(id) && !missing.includes(x)).map(([x, q]) => Math.floor(have(x) / q));
    const crafts = Math.max(1, Math.min(Math.floor((inv.cap - have(forId)) / rate), ...rest));
    const per = goal.filter(([x]) => x === Number(id)).reduce((a, [, q]) => a + q, 0);
    const want = Math.max(1, Math.ceil((per * crafts - have(id)) / rate));
    const room = Math.max(1, Math.floor((inv.cap - have(id)) / rate));
    return { n: Math.min(can, want, room) };
  }
  const craftPlanHtml = (id, plan) => {
    if (!plan) return '';
    if (plan.needs) return `<span>${esc(itemName(id))}: needs <b>${num(plan.needs[1])}</b> more ${itemLink(plan.needs[0])}</span>`;
    const made = Math.round(plan.n * saverRate());
    return `<a href="javascript:;" class="frx-chip frx-act frx-craft-now" data-frx-craft="${Number(id)}" data-frx-qty="${plan.n}"`
      + ` title="Crafts ${num(plan.n)} ${esc(itemName(id))} (about ${num(made)} with your Resource Saver), without leaving this page">Craft ${num(plan.n)} ${esc(itemName(id))}</a>`;
  };
  let craftingNow = false;
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.frx-craft-now');
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    if (craftingNow || window.itemQuickCraftPending || !window.jQuery || !window.mainView) return;
    const page = b.closest('.page');
    const { frxCraft: id, frxQty: qty } = b.dataset;
    const redraw = () => {
      const now = window.mainView.activePage.container;
      if (now !== page) return; // you've gone to another page meanwhile
      const left = window.jQuery(page).prevAll('.page-on-left:not(.cached)').first()[0];
      if (left) left.dataset.quickCraftStale = '1'; // the game refreshes the page behind when you go Back to it
      window.currentScroll = window.jQuery(page).find('.page-content').scrollTop();
      window.mainView.router.refreshPage();
    };
    craftingNow = true;
    b.classList.add('is-busy');
    b.textContent = 'Crafting…';
    actionLog(`Quick Craft helper: craft ${qty} ${itemName(id)}`);
    window.jQuery.ajax({ url: `worker.php?go=craftitem&id=${Number(id)}&qty=${Number(qty)}`, method: 'POST', timeout: 60000 })
      .done((data) => {
        const t = String(data).trim();
        if (t === 'success') { redraw(); return; }
        actionLog(`Quick Craft helper: the game said "${t.slice(0, 60)}"`);
        window.myApp.alert(t === 'cannotafford' ? 'You can\'t afford that many!' : 'This item could not be crafted.', 'Sorry!', redraw);
      })
      .fail(() => { window.myApp.alert('We could not confirm that crafting completed. Check your inventory and ingredients before trying again.', 'Unable to confirm', redraw); })
      .always(() => { craftingNow = false; });
  }, true);
  let craftworks = store.get('craftworks', null);
  debugInfo(85, 'Craftworks', () => (craftworks ? `${craftworks.items.map(([id, paused]) => `${itemName(id)}${paused ? ' (paused)' : ''}${RECIPES[id] ? '' : ' (no recipe known)'}`).join(', ') || 'empty'}, read ${ago(craftworks.at)}; Resource Saver rate ${saverRate()}` : 'not seen yet'));
  function watchCraftworks() {
    for (const p of pages('craftworks')) {
      if (p.frxCwRead || p.classList.contains('page-on-left')) continue;
      const total = (p.textContent.match(/Craftworks Items\s*\(([\d,]+)\)/i) || [])[1];
      const rows = [...p.querySelectorAll('li[data-id][data-name]')].filter((li) => li.querySelector('.pausecwbtn, .playcwbtn, .remcwitem'));
      if (total === undefined || rows.length !== toCount(total)) continue; // not drawn yet
      p.frxCwRead = true;
      craftworks = { at: Date.now(), items: rows.map((li) => [Number(li.dataset.id), /\(Paused\)/i.test(li.querySelector('.item-title').textContent) ? 1 : 0]) };
      store.set('craftworks', craftworks);
      for (const li of rows) {
        const last = li.querySelector('.item-title') && li.querySelector('.item-title').lastElementChild;
        const n = last && (last.textContent.match(/:\s*([\d,]+)\s*$/) || [])[1];
        if (n !== undefined) setCount(String(li.dataset.id), toCount(n));
      }
    }
  }
  const saverRate = () => store.get('workshop.saver', 1.45);
  const settingsCog = (href, title) => `<a class="frx-cog" href="${esc(href)}" title="${esc(title)}"><i class="fa-solid fa-gear"></i></a>`;
  let farmSettings = store.get('farm.settings', null);
  const SEED_ORDERS = [['alphabetical', 'Alphabetical'], ['growth', 'Growth Time']]; // the game's own values and words
  function noteFarmSettings(root) {
    const order = root.querySelector('#farmform select[name="seed_order"]');
    if (!order || (farmSettings && farmSettings.seed_order === order.value)) return;
    farmSettings = { at: Date.now(), seed_order: order.value };
    store.set('farm.settings', farmSettings);
  }
  function watchFarmSettings() { pages('farmsettings').forEach(noteFarmSettings); }
  debugInfo(116, 'Farm Settings', () => (farmSettings ? `Seed Display Order ${farmSettings.seed_order}, read ${ago(farmSettings.at)}` : 'not seen yet'));
  let gamePush = store.get('gamepush', null); // { at, on: { kind: bool }, name: { kind: the game's label }, device: bool }
  function noteGamePush(root) {
    const on = {};
    const name = {};
    for (const c of root.querySelectorAll('input[type="checkbox"][id^="push-"]')) {
      const kind = c.id.slice(5);
      if (kind === 'device-enabled') continue;
      on[kind] = c.checked;
      const label = root.querySelector(`label[for="${CSS.escape(c.id)}"]`);
      if (label) name[kind] = label.textContent.trim();
    }
    if (!Object.keys(on).length) return;
    const dev = root.querySelector('#push-device-enabled');
    const next = { on, name, device: !!(dev && dev.checked) };
    if (gamePush && JSON.stringify({ on: gamePush.on, name: gamePush.name, device: gamePush.device }) === JSON.stringify(next)) return;
    gamePush = { at: Date.now(), ...next };
    store.set('gamepush', gamePush);
  }
  function watchGamePush() { pages('notifications').forEach(noteGamePush); }
  document.addEventListener('change', (e) => {
    const page = e.target && e.target.id && e.target.id.startsWith('push-') && e.target.closest('.page[data-page="notifications"]');
    if (page) noteGamePush(page);
  });
  function gamePushHere() {
    try { return !!window.farmPushNative && !!window.farmPush && window.farmPush.runtimePolicyActive() === true; } catch { return false; }
  }
  const gamePushOn = (kind) => (gamePush ? gamePush.on[kind] : undefined); // true or false once the page was seen
  const gamePushGives = (kind) => !!kind && gamePushHere() && gamePushOn(kind) === true;
  debugInfo(121, 'The game\'s own notifications', () => `app bridge ${window.farmPushNative ? 'yes' : 'no'}; farmPush ${window.farmPush ? `yes, in use here: ${gamePushHere() ? 'yes' : 'no'}` : 'no'}; `
    + `Change Notification Settings ${gamePush ? `read ${ago(gamePush.at)}: ${Object.entries(gamePush.on).map(([k, v]) => `${k} ${v ? 'on' : 'off'}`).join(', ')}; new notifications on the device it was read on: ${gamePush.device ? 'on' : 'off'}` : 'not seen yet'}`);
  async function saveFarmSetting(name, value) {
    actionLog(`Farm Settings: ${name} to ${value}: reading Farm Settings`);
    const doc = await fetchPage('farmsettings.php', `your Farm Settings, to change ${name}`);
    const form = doc.querySelector('#farmform');
    const field = form && form.elements[name];
    if (!field) throw new Error(`no ${name} in Farm Settings`);
    field.value = value;
    if (field.value !== value) throw new Error(`Farm Settings has no ${value} for ${name}`);
    const reply = (await gameAction('savefarmsettings', Object.fromEntries(new FormData(form)), `Farm Settings: ${name} to ${value}`)).trim();
    actionLog(`Farm Settings: ${name} to ${value}: the game said "${reply}"`);
    if (reply !== 'success') throw new Error(`the game said "${reply}"`);
    noteFarmSettings(doc);
  }
  function seedOrderHtml() {
    const now = farmSettings && farmSettings.seed_order;
    const opts = (now ? [] : ['<option value="" selected disabled>Seed Display Order</option>'])
      .concat(SEED_ORDERS.map(([v, l]) => `<option value="${v}"${v === now ? ' selected' : ''}>${l}</option>`)).join('');
    const label = (SEED_ORDERS.find(([v]) => v === now) || [])[1];
    return `<span class="frx-seed-order" title="Seed Display Order (the game's Farm Settings): ${esc(label || 'not seen yet')}">`
      + `<i class="fa-solid fa-arrow-down-wide-short"></i><select aria-label="Seed Display Order">${opts}</select></span>`;
  }
  document.addEventListener('change', (e) => {
    const sel = e.target.closest && e.target.closest('.frx-seed-order select');
    if (!sel || !sel.value) return;
    const value = sel.value;
    saveFarmSetting('seed_order', value)
      .then(() => { if (window.mainView) window.mainView.router.refreshPage(); })
      .catch((err) => {
        sel.value = (farmSettings && farmSettings.seed_order) || ''; // back to what the game still has
        problem(err, 'Changing the Seed Display Order failed'); window.myApp.alert(`Couldn't change the Seed Display Order: ${esc(err.message)}`, 'Sorry!'); });
  }, true);
  let farmCrops = store.get('farm.crops', null);
  const farmCropListeners = [];
  const onFarmCropsChange = (fn) => farmCropListeners.push(ownFn(fn));
  const farmCropsState = () => farmCrops;
  onGameResponse(/panel_crops\.php/, (text) => {
    const doc = new DOMParser().parseFromString(text, 'text/html');
    const now = Date.now();
    const groups = new Map();
    for (const el of doc.querySelectorAll('.cropitem[data-item-id]')) {
      const seed = Number(el.dataset.itemId);
      const id = (SEEDS[seed] || [seed])[0];
      const secs = Number(el.dataset.seconds) || 0;
      let ready = secs > 0 ? now + secs * 1000 : 0;
      const was = ready && farmCrops && farmCrops.crops.find((c) => c.id === id && Math.abs(c.ready - ready) < 5000);
      if (was) ready = was.ready;
      const key = `${id}:${ready}`;
      groups.set(key, { id, ready, n: ((groups.get(key) || {}).n || 0) + 1 });
    }
    const crops = [...groups.values()].sort((a, b) => a.ready - b.ready || a.id - b.id);
    const sig = JSON.stringify(crops);
    if (farmCrops && farmCrops.sig === sig) return;
    farmCrops = { at: now, crops, sig };
    store.set('farm.crops', farmCrops);
    tellAll(farmCropListeners);
  });
  debugInfo(119, 'Farm crops (from the farm\'s own reply)', () => (farmCrops
    ? `seen ${ago(farmCrops.at)}: ${farmCrops.crops.map((c) => `${itemName(c.id)} x${c.n} ${c.ready ? (c.ready > Date.now() ? `in ${countdown(c.ready)}` : 'grown') : 'grown'}`).join(', ') || 'empty'}` : 'not seen yet'));
  let cooking = store.get('cooking', null);
  const cookingListeners = [];
  const onCookingChange = (fn) => cookingListeners.push(ownFn(fn));
  const cookingState = () => cooking;
  function readKitchen(page) {
    const ovens = [...page.querySelectorAll('li[data-kitchen-oven]')].map((li) => {
      const a = li.querySelector('a[href*="oven.php?num="]');
      const at = (step) => { const el = li.querySelector(`[data-oven-action="${step}"]`); return (el && Number(el.dataset.availableAt) * 1000) || 0; };
      return { num: Number(((a && a.getAttribute('href')) || '').match(/num=(\d+)/)?.[1]) || 0, meal: Number(li.dataset.mealId) || 0,
        ready: Number(li.dataset.readyAt) * 1000 || 0, stir: at('stir'), taste: at('taste'), season: at('season') };
    }).filter((o) => o.num);
    if (!ovens.length) return;
    const sig = JSON.stringify(ovens);
    if (cooking && cooking.sig === sig) return;
    cooking = { at: Date.now(), ovens, sig };
    store.set('cooking', cooking);
    tellAll(cookingListeners);
  }
  function watchKitchen() { for (const p of pages('kitchen')) if (onScreen(p)) readKitchen(p); }
  function nextCooking(step) {
    if (!cooking) return 0;
    const times = cooking.ovens.filter((o) => o.meal && o.ready).map((o) => (step === 'ready' ? o.ready : o[step]))
      .filter((t, i, all) => t && (step === 'ready' || t < cooking.ovens.filter((o) => o.meal && o.ready)[i].ready));
    return times.length ? Math.min(...times) : 0;
  }
  function stirEnds(o, now = Date.now()) {
    if (!o.meal || !o.ready || !o.stir || o.stir > now) return [];
    const end = now + (o.ready - now) * 0.9;
    return ['taste', 'season'].filter((s) => o[s] > now && o[s] < o.ready && o[s] > end);
  }
  debugInfo(117, 'Cooking', () => (cooking ? `${cooking.ovens.map((o) => `oven ${o.num}: ${o.meal ? `${itemName(o.meal)}, done ${o.ready ? countdown(o.ready) : '?'}, stir ${o.stir ? countdown(o.stir) : '-'}, taste ${o.taste ? countdown(o.taste) : '-'}, season ${o.season ? countdown(o.season) : '-'}` : 'empty'}`).join('; ')}; read ${ago(cooking.at)}` : 'not seen yet'));
  const tickers = new Map(); // fn -> { owner: the feature it belongs to (null for core), every, n }
  let tickTimer = 0;
  function onTick(fn, every = 1) {
    if (!tickers.has(fn)) tickers.set(fn, { owner: runningFeature, every, n: 0 });
    if (tickTimer) return;
    tickTimer = setInterval(() => {
      for (const [f, t] of [...tickers]) {
        t.n += 1;
        if (t.n % t.every) continue;
        let keep = false;
        try { keep = (!t.owner || featureOn(t.owner)) && f(); } catch (e) { problem(e, 'A timed update failed'); }
        if (!keep) tickers.delete(f);
      }
      if (!tickers.size) { clearInterval(tickTimer); tickTimer = 0; }
    }, 1000);
  }
  function whenShown(page, fn) {
    if (page.frxWaitsShown) return;
    page.frxWaitsShown = true;
    onTick(() => {
      const waits = page.isConnected && !page.classList.contains('page-on-left') && !page.classList.contains('page-on-right');
      if (waits && (!pageShown(page) || barMoving(navbarOf(page)))) return true;
      page.frxWaitsShown = false;
      if (waits) keepScroll(fn);
      return false;
    });
  }
  function placeInBar(page, html, list, redo) {
    const nav = navbarOf(page);
    const back = nav && nav.querySelector('.left');
    const title = nav && nav.querySelector('.center');
    const old = nav && nav.querySelector('.frx-inbar');
    if (old) old.classList.toggle('is-away', !pageShown(page));
    if (isPhone()) { // nothing to measure, so they're there as the page slides in
      if (old) old.remove();
      placeHtml(page, 'frx-inbar-line', list, 'before', html);
      return;
    }
    if (!back || !title) return;
    const key = `${page.dataset.page}|${innerWidth}|${document.body.classList.contains('frx-chat-hidden')}|${title.textContent.trim()}`;
    let at = barPlaces.get(key);
    if (!pageShown(page) || (!at && barMoving(nav))) { whenShown(page, redo); return; }
    const put = (on) => {
      const bar = placeHtml(nav, 'frx-inbar', on ? back : null, 'after', html, 'span');
      if (bar && at) bar.style.left = `${at.left}px`;
      return bar;
    };
    if (!at) {
      at = { left: back.offsetLeft + back.offsetWidth + 14 };
      at.fits = put(true).getBoundingClientRect().right < title.getBoundingClientRect().left - 10;
      barPlaces.set(key, at);
    }
    put(at.fits);
    placeHtml(page, 'frx-inbar-line', at.fits ? null : list, 'before', html);
  }
  const barPlaces = new Map(); // a kind of page at a width -> { left, fits }
  const REMIND_HOW = [['off', 'Off'], ['game', 'In game'], ['system', 'System notification'], ['sysvoice', 'System notification + voice'], ['voice', 'In game + voice']];
  const remindHow = (v) => ({ system: v === 'system' || v === 'sysvoice', game: v === 'game' || v === 'voice', voice: v === 'voice' || v === 'sysvoice' });
  const REMIND_VOLUMES = [100, 90, 80, 70, 60, 50, 40, 30, 20, 10];
  const remindVolume = () => { const v = Number(store.get('reminders.volume', 100)); return REMIND_VOLUMES.includes(v) ? v : 100; };
  function remindSay(text) {
    if (!window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(text);
    u.volume = remindVolume() / 100;
    window.speechSynthesis.speak(u);
  }
  let reminderList = [];
  const reminderSets = {};
  const notifyHeld = []; // system notifications made this page load (giveDueReminders)
  let reminderTimer = 0;
  const openGamePage = (url) => { const v = window.mainView || (window.myApp && window.myApp.views[0]); if (v) v.router.loadPage(url); };
  function setReminders(list, source, done = false) {
    const now = Date.now();
    const due = done ? [] : (reminderSets[source] || []).filter((r) => r.at <= now + 5000 && r.at > now - 60000 && !reminderFired(r.key) && !list.some((n) => n.key === r.key));
    list = [...due, ...list];
    reminderSets[source] = list.filter((r) => r.at && (r.how.system || r.how.game || r.how.voice));
    reminderList = Object.values(reminderSets).flat();
    clearTimeout(reminderTimer);
    const next = Math.min(...reminderList.filter((r) => !reminderFired(r.key)).map((r) => r.at));
    if (Number.isFinite(next)) reminderTimer = setTimeout(giveDueReminders, Math.max(0, next - Date.now()) + 500);
  }
  const reminderFired = (key) => (store.get('reminders.fired', {})[key] || 0) > 0;
  function giveDueReminders() {
    const now = Date.now();
    for (const r of reminderList) {
      if (r.at > now || reminderFired(r.key) || (r.feature && !isOn(r.feature))) continue;
      if (now - r.at > 10 * 60 * 1000 && !(r.until > now)) continue;
      const fired = store.get('reminders.fired', {});
      fired[r.key] = now;
      for (const k of Object.keys(fired)) if (now - fired[k] > 2 * 864e5) delete fired[k];
      store.set('reminders.fired', fired);
      if (gamePushGives(r.push)) { actionLog(`Reminder: ${r.title} left to the game's own notification (${r.push})`); continue; }
      actionLog(`Reminder: ${r.title} (${['system', 'game', 'voice'].filter((h) => r.how[h]).join(', ')})`);
      let shown = false;
      if (r.how.system) {
        const perm = 'Notification' in window ? Notification.permission : 'not in this browser';
        const note = (what) => logPush('debug.notify', { at: Date.now(), title: r.title, what, seen: document.visibilityState }, 20);
        if (perm === 'granted') {
          try {
            const n = new Notification(`Farm RPG · ${r.title}`, { body: r.body, tag: `frx-${r.key}` });
            n.onclick = () => { window.focus(); openGamePage(r.page); n.close(); };
            n.onshow = () => note('shown by the browser');
            n.onerror = () => note('the browser reported an error');
            notifyHeld.push(n); // kept until it's done with, so its events still arrive
            if (notifyHeld.length > 20) notifyHeld.shift();
            note('made');
            shown = true;
          } catch (e) { note(`refused: ${e && e.message ? e.message : e}`); }
        } else note(`not made: permission ${perm}`);
      }
      if (r.how.game || (r.how.system && !shown)) showReminderNote(r);
      if (r.how.voice) remindSay(r.title);
    }
    for (const source of Object.keys(reminderSets)) setReminders(reminderSets[source].filter((r) => r.at > now), source, true);
    remakeReminders();
  }
  const reminderMakers = {};
  function remakeReminders(quiet = false) {
    const now = Date.now();
    for (const source of Object.keys(reminderMakers)) {
      try {
        const list = reminderMakers[source]().filter((r) => (r.until || r.at) > now);
        const past = list.filter((r) => r.at <= now && !reminderFired(r.key));
        if (quiet && past.length) {
          const fired = store.get('reminders.fired', {});
          past.forEach((r) => { fired[r.key] = now; });
          store.set('reminders.fired', fired);
        }
        setReminders(list, source);
      } catch (e) { problem(e, 'Setting a reminder failed'); }
    }
  }
  function remindersFrom(source, make) { reminderMakers[source] = make; remakeReminders(); }
  function showReminderNote(r) {
    let box = document.querySelector('.frx-reminders');
    if (!box) { box = document.createElement('div'); box.className = 'frx-reminders'; document.body.append(box); }
    box.querySelector(`[data-frx-key="${CSS.escape(r.key)}"]`)?.remove();
    box.insertAdjacentHTML('beforeend', `<div class="frx-reminder" data-frx-key="${esc(r.key)}">${TAG} <b>${esc(r.title)}</b> · ${esc(r.body)} `
      + `<a href="javascript:;" class="frx-link frx-reminder-open" data-frx-page="${esc(r.page)}">Open</a><a href="javascript:;" class="frx-reminder-x" title="Close">×</a></div>`);
  }
  document.addEventListener('click', (e) => {
    const open = e.target.closest && e.target.closest('.frx-reminder-open');
    const x = e.target.closest && e.target.closest('.frx-reminder-x');
    if (!open && !x) return;
    e.preventDefault();
    e.stopPropagation();
    if (open) openGamePage(open.dataset.frxPage);
    (open || x).closest('.frx-reminder').remove();
  }, true);
  const askNotifications = () => { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); };
  onGameSelect('select[data-frx-opt]', (sel) => { if (/^sys/.test(sel.value)) askNotifications(); });
  debugInfo(118, 'Reminders', () => `${reminderList.length} set${reminderList.length ? ` (next: ${reminderList.slice().sort((a, b) => a.at - b.at).slice(0, 3).map((r) => `${r.title} ${countdown(r.at)}`).join(', ')})` : ''}; `
    + `system notifications ${'Notification' in window ? Notification.permission : 'not in this browser'}; voice ${window.speechSynthesis ? `yes, volume ${remindVolume()}%` : 'no'}`
    + `; system notifications tried (last 20, newest last): ${store.get('debug.notify', []).map((x) => `\n    ${stampText(x.at)} ${x.title}: ${x.what} (page ${x.seen})`).join('') || 'none'}`);
  onGameResponse(/worker\.php\?.*\bgo=(collectmailitem|collectallmailitems)\b/, () => readAfterAction('after collecting mail'));
  onGameResponse(/worker\.php\?.*\bgo=collectallpetitems\b.*\bitem_id=/, (text, url) => {
    let data = null;
    try { data = JSON.parse(text); } catch { return; }
    if (!data || data.status !== 'success' || !data.item_id || !Number.isFinite(Number(data.on_hand))) return;
    addToInventory({}, { [data.item_id]: Number(data.on_hand) }, false, 'a pet item collected');
    noteReply(url, `pet item collected: ${itemName(data.item_id)} now ${num(Number(data.on_hand))}`);
  });
  onGameResponse(/worker\.php\?.*\bgo=(playcw|pausecw)\b/, (text, url) => {
    const q = new URLSearchParams(url.split('?')[1] || '');
    const id = Number(q.get('id'));
    const row = craftworks && craftworks.items.find(([x]) => x === id);
    if (String(text).trim() !== 'success' || !row) return;
    row[1] = q.get('go') === 'pausecw' ? 1 : 0;
    store.set('craftworks', craftworks);
    noteReply(url, `Craftworks: item ${id} ${row[1] ? 'paused' : 'resumed'}`);
  });
  function craftworksPass(changedIds, gains = {}) { // gains: what it made is added there ({ id: n }, for mastery)
    if (!craftworks || !inv.at) return false;
    const running = craftworks.items.filter(([id, paused]) => !paused && RECIPES[id]);
    const uses = new Set(running.flatMap(([id]) => [String(id), ...RECIPES[id].map(([x]) => String(x))]));
    if (!changedIds.some((x) => uses.has(String(x)))) return false;
    const cap = inv.cap || Infinity;
    const rate = saverRate();
    const have = (x) => inv.counts[x] || 0;
    let changed = false;
    for (const [id] of running) {
      const room = cap - have(id);
      const crafts = Math.min(room, ...RECIPES[id].map(([x, q]) => Math.floor(have(x) / q)));
      if (!(crafts > 0)) continue;
      const made = Math.min(room, Math.round(crafts * rate));
      const used = Math.round(made / rate);
      RECIPES[id].forEach(([x, q]) => { inv.counts[x] = Math.max(0, have(x) - used * q); replyKept[x] = 'Craftworks, worked out'; });
      inv.counts[id] = have(id) + made;
      gains[id] = (gains[id] || 0) + made;
      replyKept[id] = 'Craftworks, worked out';
      changed = true;
    }
    return changed;
  }
  const MASTERY_GROUP = { 'Tier III': 'Tier III (M)', 'Tier IV': 'Tier IV (GM)', 'Tier V': 'Tier V (MM)' };
  const MASTERY_TIERS = MASTERY_LEVELS.map(([n, t]) => [n, MASTERY_GROUP[t] || t]);
  const levelOf = (t) => (MASTERY_LEVELS.find((l) => l[1] === t) || [0])[0];
  const MASTERY_CHIPS = [[levelOf('Tier V'), 'Mega Mastered'], [levelOf('Tier IV'), 'Grand Mastered'], [levelOf('Tier III'), 'Mastered']];
  let mastery = store.get('mastery', { at: 0, items: {} });
  const masteryListeners = [];
  const onMasteryChange = (fn) => masteryListeners.push(ownFn(fn));
  const masteryState = () => mastery;
  debugInfo(30, 'Mastery', () => (mastery.at
    ? `${Object.keys(mastery.items).length} items (${Object.values(mastery.items).filter((m) => m.mega).length} Mega), read ${ago(mastery.at)}` : 'not read'));
  debugInfo(31, 'No mastery known', () => `${noMastery.size} from item pages, ${(mastery.had || []).length} had when Mastery was read`);
  const masteryOf = (id) => mastery.items[id];
  let noMastery = new Set(store.get('mastery.none', []));
  let masteryHad = new Set(mastery.had || []);
  const masteryNone = (id) => noMastery.has(String(id)) || (masteryHad.has(String(id)) && !mastery.items[id]);
  const masterySig = () => `${mastery.at}:${Object.keys(mastery.items).length}:${noMastery.size}`;
  function setNoMastery(id, none) {
    if (noMastery.has(String(id)) === none) return;
    if (none) noMastery.add(String(id)); else noMastery.delete(String(id));
    store.set('mastery.none', [...noMastery]);
    keepScroll(() => tellAll(masteryListeners));
  }
  function saveMastery() {
    store.set('mastery', mastery);
    keepScroll(() => tellAll(masteryListeners));
  }
  const progressOf = (text) => {
    const m = String(text).replace(/\s+/g, ' ').match(/([\d,]+)\s*\/\s*(?:[\d,]+|∞)\s*Progress/i);
    return m ? toCount(m[1]) : NaN;
  };
  function watchMastery() {
    const page = newest('mastery');
    if (page && !page.frxMsRead && page.querySelectorAll('li .item-title').length > 5) {
      page.frxMsRead = true;
      const items = {};
      let mega = false;
      for (const el of page.querySelectorAll('.content-block-title, li')) {
        if (el.classList.contains('content-block-title')) { mega = /Mega Mastered/i.test(el.textContent); continue; }
        const id = hrefId(el.querySelector('a[href*="item.php?id="]'));
        if (!id) continue;
        const n = progressOf(el.textContent);
        if (mega) items[id] = { n: Number.isNaN(n) ? 1000000 : n, mega: true };
        else if (!Number.isNaN(n)) items[id] = { n };
      }
      if (Object.keys(items).length) {
        const had = new Set([...Object.keys(inv.counts).filter((id) => inv.counts[id] > 0), ...(museum ? museum.ids.map(String) : [])]);
        mastery = { at: Date.now(), items, had: [...had] };
        masteryHad = had;
        Object.keys(items).filter(masteryNone).forEach((id) => noMastery.delete(id));
        store.set('mastery.none', [...noMastery]);
        saveMastery();
      }
    }
    for (const p of pages('item')) {
      if (p.frxMsRead || p.classList.contains('page-on-left')) continue;
      const q = pageQuery(p);
      if (!q.id) continue;
      if (itemPageMastery(p, q.id)) { p.frxMsRead = true; setNoMastery(q.id, false); } else if (onHandOf(p) !== undefined) {
        p.frxMsRead = true;
        setNoMastery(q.id, true);
      }
    }
  }
  function itemPageMastery(root, id) {
    const row = [...root.querySelectorAll('li')].find((li) => /Mastery Progress/i.test(li.textContent) && /Progress/.test(li.textContent.replace(/Mastery Progress/i, '')));
    if (!row) return false;
    const text = row.textContent.replace(/Mastery Progress/i, '');
    const n = progressOf(text);
    const mega = /\/\s*∞/.test(text);
    const old = mastery.items[id];
    if (!Number.isNaN(n) && (!old || old.n !== n || !!old.mega !== mega)) {
      mastery.items[id] = mega ? { n, mega: true } : { n };
      saveMastery();
    }
    return true;
  }
  function readItemMastery(id, did) {
    afterAction(`mastery of item ${id}`, () => {
      const named = document.querySelector(`[data-id="${id}"][data-name]`);
      return fetchPage(`item.php?id=${id}`, `mastery of ${(item(id) || {}).name || (named && named.dataset.name) || `item ${id}`}, ${did}`)
        .then((doc) => { itemPageMastery(doc.body, id); setCount(Number(id), onHandOf(doc.body)); });
    });
  }
  onGameResponse(/worker\.php\?.*\bgo=craftitem\b/, (text, url) => {
    const id = new URLSearchParams(url.split('?')[1] || '').get('id');
    if (String(text).trim() === 'success' && id) readItemMastery(id, 'after crafting it');
  });
  function masteryGain(gains) {
    const factor = (effectEnd(MEAL.stew) ? 1 + FACTS['mastery.stew'] / 100 : 1) * (1 + bonus('mastery') / 100);
    const added = [];
    for (const [id, n] of Object.entries(gains)) {
      const m = mastery.items[id];
      if (!m || !(n > 0) || (m.mega && m.n === 1000000)) continue;
      mastery.items[id] = { ...m, n: m.n + Math.round(n * factor) };
      added.push(`${itemName(id)} +${Math.round(n * factor)}`);
    }
    if (!added.length) return;
    masteryWorked = `${added.join(', ')}${factor > 1 ? ` (x${+factor.toFixed(2)})` : ''}, ${clockText(Date.now(), true)}`;
    saveMastery();
  }
  let masteryWorked = '';
  debugInfo(32, 'Mastery worked out from the last reply', () => masteryWorked || 'none since the page loaded');
  const masteryShort = (n) => (n >= 1e6 ? `${+(n / 1e6).toFixed(n % 1e6 ? 2 : 0)}M` : n >= 1e3 ? `${+(n / 1e3).toFixed(n % 1e3 && n < 1e5 ? 1 : 0)}K` : String(n));
  function masteryInfo(id) {
    const m = masteryOf(id);
    if (!m) return null;
    const next = MASTERY_TIERS.find(([t]) => m.n < t);
    const tier = m.mega || !next ? 6 : MASTERY_TIERS.indexOf(next);
    const chip = (MASTERY_CHIPS.find(([t]) => m.n >= t) || [])[1] || '';
    return { n: m.n, tier, name: m.mega || !next ? 'Mega Mastered' : next[1], chip, next: m.mega || !next ? null : next[0] };
  }
  function masteryBadge(id) {
    const m = masteryInfo(id);
    if (!m) return '';
    const text = m.next ? `${masteryShort(m.n)} / ${masteryShort(m.next)}` : masteryShort(m.n);
    const tip = [m.name, m.chip && m.chip !== m.name ? m.chip : '', m.next ? `${num(m.next - m.n)} to go` : num(m.n)].filter(Boolean).join(SEP);
    return `<span class="frx-ms t${m.tier}" title="${esc(tip)}">${text}</span>`;
  }
  const masteryHtml = (id) => {
    const m = masteryInfo(id);
    if (!m) return masteryNone(id) ? '<span class="frx-ms-label">No mastery</span>' : '';
    return `<span class="frx-ms-label">${m.next ? 'Mastery' : 'Mega Mastered'}</span> ${masteryBadge(id)}`;
  };
  let quests = store.get('quests', { at: 0, open: [], done: null, personal: null });
  const questListeners = [];
  const onQuestsChange = (fn) => questListeners.push(ownFn(fn));
  let questDetail = store.get('quests.detail', {});
  const questDetailOf = (id) => questDetail[id] || null;
  debugInfo(102, 'Help Requests read (what they want and give)', () => `${Object.keys(questDetail).length} of ${quests.open ? quests.open.length : '?'} open`);
  function saveQuestDetail(id, root) {
    const wantT = titleBlock(root, /^\s*Items Requested/i);
    const giveT = titleBlock(root, /^\s*Rewards/i);
    if (!id || (!wantT && !giveT)) return false;
    if (/You completed this request!/i.test(root.body ? root.body.textContent : root.textContent)) return false;
    const rows = (t) => (underTitle(t) ? [...underTitle(t).querySelectorAll('a[href*="item.php?id="]')] : [])
      .map((a) => [hrefId(a), toCount((a.querySelector('.item-after') || {}).textContent)]).filter((r) => r[0] && r[1]);
    const d = { want: rows(wantT), give: rows(giveT) };
    if (JSON.stringify(questDetail[id]) === JSON.stringify(d)) return true;
    questDetail = { ...questDetail, [id]: d };
    store.set('quests.detail', questDetail);
    questsChanged();
    return true;
  }
  function watchQuestDetail() {
    for (const p of pages('quest')) {
      if (p.frxQDetail || !onScreen(p)) continue;
      const id = Number(pageQuery(p).id);
      if (!id || (!titleBlock(p, /^\s*Items Requested/i) && !titleBlock(p, /^\s*Rewards/i))) continue;
      p.frxQDetail = true;
      saveQuestDetail(id, p);
    }
  }
  function readQuestDetails(page) {
    const ids = [...new Set([...page.querySelectorAll('a[href*="quest.php?id="]')].map(hrefId))].filter(Boolean);
    const title = (id) => (quests.open.find((q) => q.id === id) || {}).title || id;
    return readSpaced(page, 'quest', ids.map((id) => ({ id, url: `quest.php?id=${id}`, why: `what a Help Request wants and gives (${title(id)})` })),
      ({ id }) => !!questDetail[id], ({ id }, doc) => saveQuestDetail(id, doc));
  }
  const questsState = () => quests;
  debugInfo(100, 'Help Requests', () => (quests.at
    ? `${quests.open.length} open, ${quests.done ?? '?'} completed, ${quests.personal ?? '?'} personal, read ${ago(quests.at)}` : 'not read'));
  function watchQuests() {
    const page = newest('quests');
    if (!page || page.frxQRead || !page.querySelector('a[href*="questscomp.php"]')) return;
    page.frxQRead = true;
    const open = [...page.querySelectorAll('a[href*="quest.php?id="]')].map((a) => {
      const id = hrefId(a);
      const title = (a.querySelector('.item-title strong, strong') || a).textContent.replace(/\s+/g, ' ').trim();
      return { id, title };
    }).filter((q) => q.id);
    const total = (re) => {
      const a = [...page.querySelectorAll('a[href*="questscomp.php"]')].find((x) => re.test(x.getAttribute('href')));
      const after = a && a.querySelector('.item-after');
      return after ? Number(after.textContent.replace(/[^\d]/g, '')) || 0 : null;
    };
    const before = new Set(quests.open.map((q) => q.id));
    const fresh = quests.at && open.some((q) => !before.has(q.id) && !questDone(q.id));
    const own = titleBlock(page, /^\s*Personal Requests/i);
    const ownList = own && underTitle(own);
    const ownIds = new Set(ownList ? [...ownList.querySelectorAll('a[href*="quest.php?id="]')].map(hrefId) : []);
    if (!own || ownIds.size) open.filter((q) => !ownIds.has(q.id)).forEach((q) => notInData('quest', q.id, q.title, 'your Help Requests'));
    quests = { at: Date.now(), open, done: total(/questscomp\.php$/), personal: total(/phr=1/), newAt: fresh ? Date.now() : quests.newAt || 0 };
    store.set('quests', quests);
    const gone = Object.keys(questDetail).filter((k) => !open.some((q) => q.id === Number(k)));
    if (gone.length) {
      questDetail = Object.fromEntries(Object.entries(questDetail).filter(([k]) => !gone.includes(k)));
      store.set('quests.detail', questDetail);
    }
    questsChanged();
  }
  const questsChanged = () => keepScroll(() => tellAll(questListeners));
  let questsDone = store.get('quests.done', { at: 0, ids: [] });
  debugInfo(101, 'Completed Requests', () => (questsDone.ids.length
    ? `${questsDone.ids.length} known${questsDone.at ? `, list read ${ago(questsDone.at)}` : ', list not read'}` : 'not read'));
  let doneSet = new Set(questsDone.ids);
  const questDone = (id) => (doneSet.has(Number(id)) ? true : questsDone.at ? false : undefined);
  function saveQuestsDone(ids, full) {
    questsDone = { at: full ? Date.now() : questsDone.at, ids };
    doneSet = new Set(ids);
    store.set('quests.done', questsDone);
    questsChanged();
  }
  onGameResponse(/worker\.php\?.*\bgo=collectquest\b/, (text, url) => {
    const id = Number(new URLSearchParams(url.split('?')[1] || '').get('id'));
    if (!id || !/^(success|already)$/.test(String(text).trim())) return;
    noteReply(url, 'Help Request completed');
    if (quests.open.some((q) => q.id === id)) {
      quests = { ...quests, open: quests.open.filter((q) => q.id !== id) };
      store.set('quests', quests);
    }
    if (!doneSet.has(id)) saveQuestsDone([...questsDone.ids, id], false);
    else questsChanged();
  });
  function watchQuestsDone() {
    const page = newest('questscomp');
    if (page && !page.frxQDone && !/phr=1/.test(pageUrl(page))) {
      const ids = [...page.querySelectorAll('a[href*="quest.php?id="]')]
        .map(hrefId).filter(Boolean);
      if (ids.length) { page.frxQDone = true; saveQuestsDone(ids, true); }
    }
    for (const p of pages('quest')) {
      if (p.frxQDone || p.classList.contains('page-on-left')) continue;
      const id = Number(pageQuery(p).id);
      if (!id || !p.querySelector('.page-content')) continue;
      p.frxQDone = true;
      if (/You completed this request!/i.test(p.textContent) && !doneSet.has(id)) saveQuestsDone([...questsDone.ids, id], false);
    }
  }
  const pwKey = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
  const pwState = () => store.get('pw', { at: 0, solved: [], total: 0, remaining: null });
  const pwChanged = (s) => s.at && s.remaining !== null && s.remaining !== s.total - s.solved.length;
  const pwEntered = (pw) => (pwState().at ? pwState().solved.includes(pwKey(pw)) : undefined);
  const pwListeners = [];
  const onPasswordsChange = (fn) => pwListeners.push(ownFn(fn));
  function watchPasswordLog() {
    for (const page of pages('popwlog')) {
      const title = titleBlock(page, /Passwords\s*\(\d+\s+Left\)/i);
      const m = title && title.textContent.match(/([\d,]+)\s+of\s+([\d,]+)/i);
      if (!m) continue;
      const solved = [...page.querySelectorAll('li .item-title > span:first-child')].map((s) => pwKey(s.textContent)).filter(Boolean);
      const count = toCount(m[1]);
      if (solved.length !== count) continue; // the whole list isn't on the page (yet)
      const sig = `${count}:${solved.join(',').length}`;
      if (page.frxPwSig === sig) continue;
      page.frxPwSig = sig;
      store.set('pw', { at: Date.now(), solved, total: toCount(m[2]), remaining: pwState().remaining });
      keepScroll(() => tellAll(pwListeners));
    }
  }
  let pwTried = null; // { key, at }: the last password sent, until "Remaining" answers for it
  onGameResponse(/[?&]go=trypopw\b/, (text, url) => {
    const raw = (url.match(/[?&]popw=([^&]*)/) || [])[1] || '';
    let pw = raw;
    try { pw = decodeURIComponent(raw); } catch (e) { /* sent as typed */ }
    if (pwKey(pw)) pwTried = { key: pwKey(pw), at: Date.now() };
  });
  function pwSeenRemaining(remaining) {
    const s = pwState();
    if (remaining === null || remaining === s.remaining) return s;
    const took = pwTried && s.at && s.remaining !== null && remaining === s.remaining - 1
      && Date.now() - pwTried.at < 10 * 60 * 1000 && !s.solved.includes(pwTried.key);
    const next = { ...s, solved: took ? [...s.solved, pwTried.key] : s.solved, remaining };
    pwTried = null;
    store.set('pw', next);
    if (took) queueMicrotask(() => keepScroll(() => tellAll(pwListeners))); // after the card that asked is drawn
    return next;
  }
  const pwChip = (pw, label) => `<a href="javascript:;" class="frx-chip frx-act" data-frx-pw="${esc(pw)}">${label}</a>`;
  let pwFill = null; // { pw, at }: the password to put in once the Post Office is on screen
  const pwBox = () => { const p = newest('postoffice'); return p && onScreen(p) ? p.querySelector('#popw') : null; };
  function putPassword(box, pw) {
    box.value = pw;
    box.dispatchEvent(new Event('input', { bubbles: true }));
    const li = box.closest('li');
    if (li) placeHtml(li, 'frx-pw-filled frx-note', li.querySelector('.item-content') || box, 'after', `${TAG} Filled in for you. <b>Submit Password</b> sends it.`);
    box.scrollIntoView({ block: 'center' }); // your own tap asked for it
  }
  function fillPassword(pw) {
    const box = pwBox();
    if (box) { putPassword(box, pw); return; }
    pwFill = { pw, at: Date.now() };
    openGamePage('postoffice.php');
  }
  function watchPasswordFill() {
    if (!pwFill) return;
    if (Date.now() - pwFill.at > 30000) { pwFill = null; return; }
    const box = pwBox();
    if (!box) return;
    const { pw } = pwFill;
    pwFill = null;
    putPassword(box, pw);
  }
  function elsewhereHtml(id, lead = TAG) {
    const from = ITEM_FROM[id];
    if (!from) return '';
    const lines = [];
    const first = () => (lines.length ? '' : `${lead} `);
    for (const [pw, qty, libPage] of from.pw || []) {
      const key = `from.pw.${id}.${pwKey(pw)}`;
      const src = libPage ? `<a class="frx-link" href="${esc(libraryHref(libPage))}" title="The Library's page that gives the password">Library: ${esc(libPage)}</a>` : buddyLink('passwords/');
      const entered = pwEntered(pw);
      lines.push(`<div data-frx-fold-box="${esc(key)}" data-frx-fold-start="folded">${first()}A Secret Password at the ${gameLink('Post Office')} gives ${qty ? `<b>${num(qty)}</b>` : 'it'} (${src})`
        + ` · <span data-frx-fold="${esc(key)}">Password <span class="frx-lead">(spoiler)</span></span> <b class="frx-fold-body">${esc(pw)}</b>`
        + ` · ${entered ? 'You\'ve entered it' : pwChip(pw, 'Fill it in at the Post Office')}</div>`);
    }
    if (from.quiz) {
      const list = from.quiz.map(([name, score, qty]) => `${esc(name)}: a score of <b>${num(score)}</b> gives <b>${num(qty)}</b>`);
      lines.push(`<div>${first()}A ${gameLink('Schoolhouse')} quiz gives it (${buddyLink('quizzes/')}) · ${list.join(SEP)}</div>`);
    }
    for (const sid of [...new Set((from.adv || []).map((a) => a[0]))]) {
      const ends = from.adv.filter((a) => a[0] === sid);
      const amts = [...new Set(ends.map((a) => a[2]))];
      lines.push(`<div>${first()}${ends.length > 1 ? `<b>${num(ends.length)}</b> endings` : 'An ending'} of ${storyItemLink(`storylaunch.php?id=${sid}`, id, esc(ADVENTURES[sid].n))}`
        + ` (Redbrook Adventures) ${ends.length > 1 ? 'give' : 'gives'} ${amts.length === 1 ? `<b>${num(amts[0])}</b>` : 'it'}</div>`);
    }
    return lines.join('');
  }
  let effects = store.get('effects', {});
  let mealUses = store.get('meal.uses', {}); // meals that last a number of uses (see mealUsesLeft)
  const effectListeners = [];
  const onEffectsChange = (fn) => effectListeners.push(ownFn(fn));
  const effectEnd = (id) => ((effects[id] || 0) > Date.now() ? effects[id] : 0);
  const effectTimes = () => Object.entries(effects).map(([id, end]) => [Number(id), end]);
  function readEffects(root) {
    const found = {};
    if (!window.luxon) return found;
    for (const cd of root.querySelectorAll('[data-countdown-to]')) {
      const tile = cd.closest('.quick-meal-item');
      const btn = tile && tile.querySelector('.usemealbtn[data-id]');
      const link = !btn && cd.closest('.item-link, a[href]');
      const id = btn ? btn.dataset.id : hrefId(link);
      if (!id) continue;
      const end = window.luxon.DateTime.fromISO(cd.dataset.countdownTo, { zone: 'America/Chicago' }).toMillis();
      if (end) found[id] = end;
    }
    return found;
  }
  const BONUS_WORDS = { friendship: /friendship/i, mastery: /mastery/i, silver: /silver/i };
  const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  function datesInclude(text, day) {
    const ds = [...text.matchAll(new RegExp(`\\b(?:(\\d{1,2})/(\\d{1,2})\\b|(${MONTHS.join('|')})\\.?\\s+(\\d{1,2})\\b)`, 'gi'))]
      .map((m) => (m[1] ? [Number(m[1]), Number(m[2])] : [MONTHS.indexOf(m[3].toLowerCase()) + 1, Number(m[4])]))
      .filter(([mo, d]) => mo >= 1 && mo <= 12 && d >= 1 && d <= 31);
    if (!ds.length) return false;
    const [y, mo, d] = day.split('-').map(Number);
    const today = Date.UTC(y, mo - 1, d);
    const at = ([m, dd]) => [y - 1, y, y + 1].map((yy) => Date.UTC(yy, m - 1, dd)).sort((a, b) => Math.abs(a - today) - Math.abs(b - today))[0];
    const last = at(ds[ds.length - 1]);
    const first = ds.length > 1 ? at(ds[0]) : last - 60 * 864e5;
    return first <= today && today <= last;
  }
  function bonusesIn(text, found) {
    for (const m of text.matchAll(/\+\s?(\d{1,3})%\s*(?:more\s+|towards\s+)?([a-z][a-z ,&]{2,120})/gi)) {
      if (/\bup\s+to\s*$/i.test(text.slice(0, m.index))) continue;
      const list = m[2].split(/\b(?:through|until|till|from|for|when|while|during|if)\b/i)[0];
      for (const [key, re] of Object.entries(BONUS_WORDS)) if (re.test(list) && !found[key]) found[key] = Number(m[1]);
    }
    return found;
  }
  function readBonuses(root) {
    const copy = root.cloneNode(true);
    const update = copy.querySelector('#recent-update-content');
    const updateText = update ? update.textContent.replace(/\s+/g, ' ') : '';
    copy.querySelectorAll('[data-storage-key="hide_recent_update"], #recent-update-content, a[href*="item.php"]')
      .forEach((el) => el.remove());
    const found = bonusesIn(copy.textContent.replace(/\s+/g, ' '), {});
    if (updateText && datesInclude(updateText, gameDay())) bonusesIn(updateText, found);
    return found;
  }
  const bonus = (key) => {
    const day = gameDay();
    const b = store.get('bonuses', null);
    return Math.max(b && b.day === day ? (b.found[key] || 0) : 0,
      ...(eventPosts.bonuses || []).filter((x) => x.from <= day && day <= x.to).map((x) => x.found[key] || 0));
  };
  const setBonuses = (found) => store.set('bonuses', { day: gameDay(), found });
  debugInfo(60, 'Event bonuses', () => {
    const b = store.get('bonuses', null);
    const dated = (eventPosts.bonuses || []).map((x) => `${JSON.stringify(x.found)} ${x.from} to ${x.to}`).join('; ');
    return `${b ? `${JSON.stringify(b.found)} on ${b.day}` : 'none read'} (Home); ${dated || 'none'} (update posts)`;
  });
  const EVENTS_V = 2;
  let eventPosts = store.get('events', { post: 0, at: 0, list: [] });
  if (eventPosts.v !== EVENTS_V) eventPosts = { ...eventPosts, post: 0 };
  let eventsTried = 0;
  const eventListeners = [];
  const onEventDates = (fn) => eventListeners.push(ownFn(fn));
  const MON = `(${MONTHS.map((m) => `${m.slice(0, 3)}(?:${m.slice(3)})?`).join('|')})`;
  const monthNo = (s) => MONTHS.findIndex((m) => m.startsWith(s.slice(0, 3).toLowerCase())) + 1;
  function untilDay(line, posted) {
    const re = new RegExp(`(?:\\b(?:through|thru|until|till|ends?(?: on)?)\\s+(?:late |evening |mid-?morning )*|\\d\\s*-\\s*)(?:the end of ${MON}\\b|(\\d{1,2})/(\\d{1,2})\\b|${MON}\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b)`, 'gi');
    const m = [...line.matchAll(re)].pop();
    if (!m) return '';
    const mo = m[1] ? monthNo(m[1]) : m[2] ? Number(m[2]) : monthNo(m[4]);
    let y = Number(posted.slice(0, 4));
    if (mo < Number(posted.slice(5, 7))) y += 1; // December's post, January's date
    const d = m[1] ? new Date(Date.UTC(y, mo, 0)).getUTCDate() : Number(m[3] || m[5]);
    return mo >= 1 && mo <= 12 && d >= 1 && d <= 31 ? `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}` : '';
  }
  function eventSpan(line, posted) {
    const month = (w) => (w && w.length > 2 ? MONTHS.findIndex((m) => m.startsWith(w.toLowerCase())) + 1 : 0);
    const nth = '(?:st|nd|rd|th)?';
    const m = line.match(new RegExp(`(?:\\b([a-z]+)\\.?\\s+)?\\b(?:(\\d{1,2})/)?(\\d{1,2})${nth}\\s*(?:-|–|through|thru|to)\\s*(?:[a-z]+day\\s+)?(?:([a-z]+)\\.?\\s+)?(?:(\\d{1,2})/)?(\\d{1,2})${nth}\\b`, 'i'));
    if (!m) return null;
    const m1 = Number(m[2]) || month(m[1]) || (line.match(/[a-z]+/gi) || []).map(month).find(Boolean) || 0;
    const m2 = Number(m[5]) || month(m[4]) || m1;
    const [d1, d2] = [Number(m[3]), Number(m[6])];
    if (!m1 || m1 > 12 || m2 > 12 || !d1 || d1 > 31 || !d2 || d2 > 31) return null;
    const [py, pm] = posted.split('-').map(Number);
    const y1 = m1 - pm < -6 ? py + 1 : m1 - pm > 6 ? py - 1 : py; // the year closest to the post
    const text = (y, mo, d) => `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const span = { from: text(y1, m1, d1), to: text(m2 < m1 ? y1 + 1 : y1, m2, d2) };
    return span.from <= span.to ? span : null;
  }
  function eventBonuses(lines, posted) {
    const out = [];
    let at = null;
    for (const line of lines) {
      if (!line.startsWith('-')) {
        const span = /\bevent\b/i.test(line) ? eventSpan(line, posted) : null;
        at = span && { ...span, found: {} };
        if (at) out.push(at);
      } else if (at) bonusesIn(line, at.found);
    }
    return out.filter((x) => Object.keys(x.found).length);
  }
  function readEventPosts(root) {
    const list = [];
    const bonuses = [];
    let newestPost = 0;
    for (const card of root.querySelectorAll('.recentUpdates')) {
      const a = card.querySelector('.card-header a[href*="about.php?id="]');
      const when_ = a && a.textContent.match(new RegExp(`${MON}\\s+(\\d{1,2})\\w*,?\\s+(\\d{4})`, 'i'));
      const body = card.querySelector('.card-content-inner');
      if (!when_ || !body) continue;
      newestPost = Math.max(newestPost, hrefId(a));
      const posted = `${when_[3]}-${String(monthNo(when_[1])).padStart(2, '0')}-${when_[2].padStart(2, '0')}`;
      const copy = body.cloneNode(true);
      copy.querySelectorAll('[style*="display:none"], [style*="display: none"]').forEach((el) => el.remove());
      copy.querySelectorAll('img').forEach((img) => img.replaceWith(img.getAttribute('alt') || ''));
      copy.querySelectorAll('br').forEach((br) => br.replaceWith('\n'));
      const lines = copy.textContent.split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
      bonuses.push(...eventBonuses(lines, posted));
      let event = '';
      let section = null;
      for (const line of lines) {
        const to = untilDay(line, posted);
        if (!line.startsWith('-')) {
          if (/\bevent\b/i.test(line) && to) event = to; // the event's own headline
          section = event && /\(starts\b/i.test(line) ? { to: event, text: line, own: false } : null;
          if (section) list.push(section);
        } else if (section && section.text.length < 900) section.text += ` ${line}`;
        if (to) list.push({ to, text: line.replace(/^-\s*/, ''), own: true });
      }
    }
    if (!newestPost) return false;
    const today = gameDay();
    eventPosts = { v: EVENTS_V, post: newestPost, at: Date.now(), list: list.filter((x) => x.to >= today), bonuses: bonuses.filter((x) => x.to >= today) };
    store.set('events', eventPosts);
    checkEffects(); // gift XP goes by the bonuses
    keepScroll(() => tellAll(eventListeners));
    return true;
  }
  function watchEventPosts() {
    for (const p of pages('about')) {
      if (p.frxEventsRead || !p.querySelector('.recentUpdates')) continue;
      p.frxEventsRead = true;
      if (p.querySelectorAll('.recentUpdates').length > 1) readEventPosts(p);
    }
    if (['events', 'friendship', 'mastery'].some(isOn)) needEventDates();
  }
  function needEventDates() {
    const newPost = Math.max(0, ...[...homePages()].map((h) => hrefId(h.querySelector('#recent-update-content a[href*="about.php?id="]'))));
    if ((eventPosts.post && newPost <= eventPosts.post) || Date.now() - eventsTried < 36e5) return;
    eventsTried = Date.now();
    fetchPage('about.php', 'when the event\'s things go, and its bonuses (the game\'s update posts; once per new post)')
      .then((doc) => readEventPosts(doc.body))
      .catch((e) => problem(e, 'Reading the update posts failed'));
  }
  debugInfo(61, 'Event dates', () => (eventPosts.at ? `update ${eventPosts.post}, read ${ago(eventPosts.at)}: ${eventPosts.list.filter((x) => x.to >= gameDay()).map((x) => `${x.to} ${x.own ? '' : '(the event\'s) '}"${x.text.slice(0, 80)}"`).join('; ') || 'nothing dated now'}` : 'update posts not read yet'));
  function lineNames(text, name) {
    const at = sameText(text).indexOf(sameText(name));
    if (at < 0 || !name) return false;
    const t = sameText(text);
    return !/[a-z0-9]/.test(t[at - 1] || ' ') && !/[a-rt-z0-9]/.test(t[at + sameText(name).length] || ' ')
      && !/\b(?:at|in|from|on|to|near|visit)\s+(?:the\s+)?$/.test(t.slice(0, at));
  }
  const sameText = (s) => String(s).toLowerCase().replace(/[’‘]/g, '\'');
  let eventLinesKept = {};
  function eventLines(own) {
    const day = gameDay();
    if (eventLinesKept.of !== eventPosts || eventLinesKept.day !== day) {
      const now = eventPosts.list.filter((x) => x.to >= day).sort((a, b) => (a.to < b.to ? 1 : -1));
      eventLinesKept = { of: eventPosts, day, true: now.filter((x) => x.own), false: now.filter((x) => !x.own) };
    }
    return eventLinesKept[own];
  }
  const eventNamed = (name) => eventLines(true).find((x) => lineNames(x.text, name)) || null;
  function eventPage(name, href) {
    if (Object.values(GAME_PAGES).includes(href)) return null;
    return eventNamed(name) || (/^event/.test(href) && eventLines(false).find((x) => sameText(x.text).includes(sameText(name)))) || null;
  }
  let eventFlags = store.get('events.items', []); // items whose page says "Event Item ... Yes"
  const inMonths = (months) => {
    const now = Number(gameDay().slice(5, 7));
    const [a, b] = months.split(/[-/]/).map(monthNo);
    if (!b || months.includes('/')) return now === a || now === b;
    return a <= b ? now >= a && now <= b : now >= a || now <= b;
  };
  function eventItem(id, onlyKnown = false) {
    const months = SEASONAL[id];
    const flagged = eventFlags.includes(Number(id));
    if (!months && !flagged) return null;
    const named = eventNamed(itemName(id));
    if (named) return named;
    if (months) return inMonths(months) ? { months } : null;
    return onlyKnown ? null : {};
  }
  function watchEventItems() {
    for (const p of pages('item')) {
      if (p.frxEventItem) continue;
      const id = Number(p.dataset.itemId) || Number(pageQuery(p).id);
      const row = eventItemRow(p);
      if (!id || !p.querySelector('.list-block li')) continue;
      p.frxEventItem = true;
      if (row && !eventFlags.includes(id)) { eventFlags = [...eventFlags, id]; store.set('events.items', eventFlags); }
    }
  }
  const eventItemRow = (page) => [...page.querySelectorAll('.list-block li')].find((li) => /^\s*Event Item\b/.test((li.querySelector('.item-title') || {}).textContent || '') && /\bYes\b/.test((li.querySelector('.item-after') || {}).textContent || ''));
  const EVENT_LEAF = '/img/items/icon_leaf.png';
  const shortDay = (day) => dayText(day).replace(/,.*$/, '');
  const eventWords = (ev) => (!ev ? '' : ev.to ? `${ev.own ? 'until' : 'event ends'} ${shortDay(ev.to)}` : ev.months || '');
  const eventTip = (ev) => (ev.to ? (ev.own ? `For the event. The game's update post: "${ev.text}"` : `For the event, whose last day is ${shortDay(ev.to)}. The game's update post gives this no day of its own.`)
    : ev.months ? `For the event. The Library lists it for ${ev.months}; no exact day is given.` : 'An event item, by its own page. No day is given.');
  const eventMark = (ev, words = true) => (ev ? `<span class="frx-event" title="${esc(eventTip(ev))}"><img src="${EVENT_LEAF}" alt="Event">${words && eventWords(ev) ? ` ${esc(eventWords(ev))}` : ''}</span>` : '');
  function titleMark(title, html) {
    if (!title) return;
    let el = title.querySelector('.frx-event-at');
    if (!html) { if (el) el.remove(); return; }
    if (!el) {
      el = document.createElement('span');
      el.className = 'frx-event-at';
      const br = title.querySelector('br');
      if (br) br.before(el); else title.append(el);
    }
    setHtml(el, html);
  }
  function eventDropsHtml(seedId) {
    const by = new Map(); // the words -> [an event, items]
    for (const [id, rows] of Object.entries(LIB_DROPS)) {
      if (!rows.some(([kind, place, months]) => kind === 'farm' && months && place === itemName(seedId))) continue;
      const ev = eventItem(Number(id), true);
      if (!ev) continue;
      const w = eventWords(ev);
      by.set(w, [ev, [...((by.get(w) || [])[1] || []), Number(id)]]);
    }
    return [...by.values()].map(([ev, ids]) => `${eventMark(ev)}: <span class="frx-lead">also drops</span> ${ids.map((i) => itemLink(i)).join(', ')}`).join(SEP);
  }
  const eventsOn = (key) => isOn('events') && opt('events', key);
  const PERK_PAGES = { skill: 'perks.php', gold: 'supply.php' };
  const perkListeners = [];
  const onPerksChange = (fn) => perkListeners.push(ownFn(fn));
  const perkData = () => store.get('perks', {});
  const perkYesNo = (names) => names.map((n) => `${n} ${hasPerk(n) === null ? '?' : hasPerk(n) ? 'yes' : 'no'}`).join(', ');
  for (const [order, kind, label] of [[10, 'skill', 'Perks page'], [11, 'gold', 'Farm Supply']]) {
    debugInfo(order, label, () => { const k = perkData()[kind]; return k ? `${k.names.length} owned, read ${ago(k.at)}` : 'not read'; });
  }
  debugInfo(52, 'Quick Meals perk (Eat buttons)', () => perkYesNo(['Quick Meals']));
  debugInfo(81, 'Friendship perks', () => perkYesNo(['Friendship Primer', 'O.M.G I', 'O.M.G II']));
  debugInfo(82, 'Crop Amounts perks', () => perkYesNo(['Double Prizes I', 'Double Prizes II']));
  debugInfo(83, 'Flea Market odds perks', () => perkYesNo(['Eagle Eye', 'Iron Depot', 'Lemon Squeezer', 'Reinforced Netting', 'Fishing Trawl']));
  const perksUnseenText = () => `Open your ${gameLink('Perks')} and ${gameLink('Farm Supply')} once so your perks are counted.`;
  function hasPerk(name) {
    const d = perkData();
    const kinds = Object.values(d).filter((k) => k && k.names);
    if (!kinds.length) return null;
    return kinds.some((k) => k.names.includes(name)) || (kinds.length < 2 ? null : false);
  }
  const ODDS_PERKS = ['Eagle Eye', 'Iron Depot', 'Lemon Squeezer', 'Reinforced Netting', 'Fishing Trawl'];
  const oddsPerks = () => Object.fromEntries(ODDS_PERKS.map((p) => [p, hasPerk(p)]));
  const apItems = (p = oddsPerks()) => (p['Lemon Squeezer'] ? FACTS['ap.squeezer'] : FACTS['ap.items']);
  const netFish = (p = oddsPerks()) => (p['Reinforced Netting'] ? FACTS['net.reinforced'] : FACTS['net.fish']) + (p['Fishing Trawl'] ? FACTS['net.trawl'] : 0);
  const dropRate = (way, p = oddsPerks()) => way[2 + (p['Iron Depot'] ? 1 : 0) + (p['Eagle Eye'] ? 2 : 0)];
  const perUse = (n, t, one, many) => (t >= n
    ? `${(t / n) >= 10 ? num(t / n) : (t / n).toFixed(1).replace(/\.0$/, '')} per ${one}`
    : `1 per ${num(n / t)} ${many}`);
  function dropOddsText(way, perTry = true, p = oddsPerks()) {
    const n = dropRate(way, p);
    const fishing = way[0] === 'caught at';
    const use = !perTry ? '' : fishing ? perUse(n, netFish(p), 'Large Net', 'Large Nets')
      : way[6] ? perUse(n, apItems(p) / way[6], 'AP', 'APs') : '';
    return use || `${oneInText(n)} ${fishing ? 'catches' : 'explores'}`;
  }
  function waysHtml(ways, perTry = true) {
    const p = oddsPerks();
    return namesHtml(ways.map((w) => {
      if (typeof w === 'string') {
        return [w.split(/(?<=^|, )([^,]+?)(?= pets \(level \d+\))/).map((part, i) => (i % 2 ? buddyName(esc(part), 'pet', part) : esc(part))).join(''), w];
      }
      if (w[0] === 'place') {
        const when_ = w[3] ? ` (${w[3]})` : '';
        return [(w[1] === 'farm' ? esc(w[2]) : placeLink(w[2], w[1])) + when_, w[2] + when_];
      }
      return [`${placeLink(w[1], w[0] === 'caught at' ? 'fish' : 'explore')} (${dropOddsText(w, perTry, p)})`, w[1]];
    }), Infinity);
  }
  function alsoFromHtml(id, perTry = true) {
    const ways = FLEA[id] ? FLEA[id][1] : ALSO[id];
    if (!ways) return '';
    const camp = campHtml(id);
    const [day] = campWeeks(id).pop() || [''];
    const parts = [
      FLEA[id] ? gameLink('Flea Market', FLEA_GOLD[id] ? `${num(FLEA_GOLD[id])} Gold each, when it's on sale` : '') : '',
      ways.length ? waysHtml(ways, perTry) : '',
      camp ? `${camp(false)} (${day === gameDay() ? 'on sale this week' : `last sold ${dayText(day)}`})` : '',
    ].filter(Boolean);
    return parts.length ? `<span class="frx-lead">Also from:</span> ${parts.join(', ')}` : 'Not found anywhere else';
  }
  const lovedBy = (id) => townsfolkNow().map((p) => {
    const how = { best: 'Super Loves', loves: 'Loves' }[giftTier(p, id)];
    return how ? [buddyName(tipHtml(esc(p.name), how), 'townsfolk', p.name), `${p.name} (${how})`] : null;
  }).filter(Boolean);
  function useHtml(id) {
    const does = MEALS[id] ? mealShort(MEALS[id]) : ARTIFACTS[id] || '';
    const items = (list) => list.map((i) => [itemLink(i), itemName(i)]);
    const madeWith = (recipes, has) => Object.keys(recipes).filter((k) => recipes[k].some(has)).map(Number);
    const wants = questsState().open.map((q) => [q, ((questDetailOf(q.id) || { want: [] }).want.find(([i]) => i === id) || [])[1]]).filter((x) => x[1]);
    const mining = miningUse(id);
    const loved = lovedBy(id);
    const uses = [
      labelledHtml('Help Requests', wants.map(([q, n]) => {
        const count = invCount(id) === undefined ? `${num(n)} needed` : `${num(invCount(id))} / ${num(n)}`;
        return [`<a class="frx-link" href="quest.php?id=${q.id}">${esc(q.title)}</a> (<b>${count}</b>)`, `${q.title} (${count})`];
      })),
      labelledHtml('Workshop', items(madeWith(RECIPES, ([i]) => i === id))),
      labelledHtml('My Kitchen', items(madeWith(KITCHEN, (i) => i === id))),
      mining,
      ...usedByLines(id),
      WELL[id] ? gameLink('Wishing Well', `One toss can give:\n${tipList(WELL[id].map(([i]) => itemName(i)))}`) : '',
      loved.length ? `${gameLink('Friendship Levels', 'Townsfolk who love it', 'Gift')}: ${namesHtml(loved)}` : '',
    ].filter(Boolean);
    return [does ? `<span class="frx-lead">What it does:</span> ${esc(does)}` : '',
      uses.length ? `<span class="frx-lead">Uses:</span> ${uses.join(SEP)}` : ''].filter(Boolean).join('<br>');
  }
  const GIFT_XP = { best: 0, loves: FACTS['gift.loves'], likes: FACTS['gift.likes'], hates: FACTS['gift.hates'], none: FACTS['gift.other'] };
  const NPC_LIST = Object.values(NPCS);
  const npcNorm = (s) => String(s || '').toLowerCase().replace(/\bcpt\.?\s/g, 'captain ').replace(/\s+/g, ' ').trim();
  function npcByName(name) {
    const n = npcNorm(name);
    if (!n) return null;
    const exact = NPC_LIST.find((p) => npcNorm(p.name) === n);
    if (exact) return exact;
    const first = NPC_LIST.filter((p) => npcNorm(p.name).split(' ')[0] === n.split(' ')[0]);
    return first.length === 1 ? first[0] : null;
  }
  const npcFromImg = (img) => img && NPCS[img.getAttribute('src').split('?')[0].split('/').pop()];
  const npcFor = (img, name) => npcFromImg(img) || npcByName(name);
  function giftTier(npc, id) {
    let copy = 'none';
    for (const key of ['best', 'loves', 'likes', 'hates']) if (npc[key].includes(id)) { copy = key; break; }
    if (copy === 'none' && npc.xp[id]) copy = 'loves'; // Heart Container, Bouquet of Flowers
    const seen = (gameTiers()[npc.name] || {})[id];
    if (!seen) return copy;
    if (seen === 'loves') return copy === 'best' ? 'best' : 'loves'; // the mailbox shows a Super Love as loved
    return 'likes';
  }
  const totdToday = () => { const t = store.get('totd', null); return t && t.day === gameDay() ? t.name : ''; };
  function isTotdNpc(npc) {
    return !!totdToday() && npcByName(totdToday()) === npc; // the page may say "Charles", not the full name
  }
  debugInfo(70, 'Townsfolk of the Day', () => { const t = store.get('totd', null); return t ? `${t.name} on ${t.day}` : 'unknown'; });
  const DATA_BUILT_AT = Date.parse(`${DATA_BUILT}T00:00:00Z`) || 0;
  function townsfolkNow() {
    const t = store.get('townsfolk', null);
    if (!t) return NPC_LIST;
    return NPC_LIST.filter((p) => t.names.includes(p.name) || (!t.seen.includes(p.name) && t.at < DATA_BUILT_AT));
  }
  function watchTownsfolk() {
    const page = newest('npclevels');
    if (!page || page.frxTownsfolk) return;
    const cards = [...page.querySelectorAll('.col-33')].filter((c) => c.querySelector('.progressbar'));
    if (!cards.length) return; // the game hasn't drawn its list yet
    page.frxTownsfolk = true;
    const names = [];
    for (const card of cards) {
      const img = card.querySelector('a img.itemimg');
      const strong = card.querySelector('strong');
      const npc = npcFor(img, strong && strong.textContent);
      if (npc) names.push(npc.name);
      else if (img) notInData('townsfolk', img.getAttribute('src').split('?')[0].split('/').pop(), strong && strong.textContent, 'Friendship Levels');
    }
    const old = store.get('townsfolk', null);
    const seen = [...new Set([...(old ? old.seen : []), ...names])].sort();
    store.set('townsfolk', { at: Date.now(), names: names.sort(), seen });
  }
  debugInfo(71, 'Townsfolk the game lists (Friendship Levels)', () => {
    const t = store.get('townsfolk', null);
    if (!t) return `not seen yet; data built ${DATA_BUILT}`;
    const gone = NPC_LIST.filter((p) => !townsfolkNow().includes(p)).map((p) => p.name);
    return `${t.names.length} on ${stampText(t.at)}; data built ${DATA_BUILT}; in the data but not listed now: ${gone.join(', ') || 'none'}; ever listed: ${t.seen.length}`;
  });
  function detectedFriendshipPerks() {
    const found = ['Friendship Primer', 'O.M.G I', 'O.M.G II'].map(hasPerk);
    if (found.every((v) => v === null)) return null;
    return { primer: !!found[0], omg: (found[1] ? 1 : 0) + (found[2] ? 1 : 0), partial: found.some((v) => v === null) };
  }
  const friendshipPerkSig = (p) => (p ? `${p.primer ? 1 : 0}:${p.omg}` : '');
  function friendshipPerks() {
    const found = detectedFriendshipPerks();
    const mine = store.get('friendship.perks', null);
    if (mine && (!found || mine.basis === friendshipPerkSig(found))
      && !(found && friendshipPerkSig(found) === friendshipPerkSig({ primer: !!mine.primer, omg: mine.omg || 0 }))) {
      return { primer: !!mine.primer, omg: mine.omg || 0, source: 'manual' };
    }
    if (found) return { ...found, source: found.partial ? 'partial' : 'found' };
    return { primer: false, omg: 0, source: 'none' };
  }
  function giftMultiplier(npc) {
    const p = friendshipPerks();
    return (isTotdNpc(npc) ? FACTS['gift.totd'] : 1) * (p.primer ? 1 + FACTS['gift.primer'] / 100 : 1)
      * (effectEnd(MEAL.overTheMoon) ? 1 + FACTS['gift.moon'] / 100 : 1)
      * (1 + bonus('friendship') / 100);
  }
  const friendLevelOf = (xp) => {
    let lvl = 1;
    while (lvl < 99 && xp >= LEVEL_XP[lvl]) lvl++;
    return lvl;
  };
  const friendXp = (lvl, pct) => (lvl >= 99 ? LEVEL_XP[98] : LEVEL_XP[lvl - 1] + (LEVEL_XP[lvl] - LEVEL_XP[lvl - 1]) * pct / 100);
  function levelPreview(now, gain) {
    const from = friendLevelOf(now);
    const after = Math.max(0, Math.min(LEVEL_XP[98], now + gain));
    const to = friendLevelOf(after);
    if (to >= 99) return ` → Lv 99${from < 99 ? ` (+${99 - from})` : ''}`;
    const pctAt = (xp, lvl) => Math.floor((xp - LEVEL_XP[lvl - 1]) / (LEVEL_XP[lvl] - LEVEL_XP[lvl - 1]) * 100);
    const pct = pctAt(after, to);
    const diff = to - from;
    if (!diff && pct === pctAt(now, from)) return '';
    return ` → Lv ${to} ${pct}%` + (diff ? ` (${diff > 0 ? '+' : ''}${diff})` : '');
  }
  const giftsGivenRaw = () => store.get('friendship.given', {});
  debugInfo(80, 'Mailboxes read', () => {
    const given = Object.values(giftsGivenRaw());
    return given.length ? `${given.length}, oldest ${ago(Math.min(...given.map((g) => g.at || 0)))}` : 'none';
  });
  const friendLevelSeen = (name) => {
    const g = giftsGivenRaw()[name];
    const lvl = g && !Array.isArray(g) ? parseInt(g.mark, 10) : NaN;
    return Number.isFinite(lvl) ? lvl : undefined;
  };
  const giftsGiven = () => Object.fromEntries(Object.entries(giftsGivenRaw()).map(([k, v]) => [k, Array.isArray(v) ? v : v.ids]));
  let givenTiers = null;
  const gameTiers = () => givenTiers
    || (givenTiers = Object.fromEntries(Object.entries(giftsGivenRaw()).map(([k, v]) => [k, (v && v.tiers) || {}])));
  window.addEventListener('storage', (e) => { if (!e.key || e.key === 'frx.friendship.given') givenTiers = null; });
  const giveButtons = (root) => [...root.querySelectorAll('button[data-to][data-id][data-name]')];
  const giveButton = (root, id) => root.querySelector(`button[data-to][data-name][data-id="${Number(id)}"]`);
  function readTiers(block) {
    const tiers = {};
    for (const row of block.querySelectorAll('.item-content')) {
      const id = hrefId(row.querySelector('a[href*="item.php?id="]'))
        || Number((giveButtons(row)[0] || { dataset: {} }).dataset.id);
      const img = row.querySelector('.item-title > strong > img');
      const src = img ? img.getAttribute('src') || '' : '';
      if (!id || !src) continue;
      if (/love/i.test(src)) tiers[id] = 'loves';
      else if (/like/i.test(src)) tiers[id] = 'likes';
    }
    return tiers;
  }
  function rememberGiven(root, npc) {
    const title = titleBlock(root, /Discovered/i);
    const block = underTitle(title, '.list-block');
    if (!block) return;
    const ids = giveButtons(block).map((b) => Number(b.dataset.id)).sort((a, b) => a - b);
    const tiers = readTiers(block);
    const level = root.querySelector('#npc_level');
    const bar = root.querySelector('.currentnpc.progressbar');
    const mark = level ? `${parseInt(level.textContent, 10)}:${bar ? bar.dataset.progress : ''}` : '';
    const all = giftsGivenRaw();
    const old = all[npc.name];
    if (old && !Array.isArray(old) && old.mark === mark && JSON.stringify(old.ids) === JSON.stringify(ids)
      && JSON.stringify(old.tiers || {}) === JSON.stringify(tiers) && Date.now() - old.at < 3600 * 1000) return;
    all[npc.name] = { ids, at: Date.now(), mark, tiers };
    store.set('friendship.given', all);
    givenTiers = null;
  }
  function mailboxNpc(page) {
    const level = page.querySelector('#npc_level');
    const li = level && level.closest('li');
    return li ? npcFor(li.querySelector('.item-media img'), (pageTitle(page) || '').replace(/[’']s Mailbox$/i, '')) : null;
  }
  function mailboxXp(page) {
    const bar = page.querySelector('.currentnpc.progressbar');
    return friendXp(parseInt((page.querySelector('#npc_level') || {}).textContent, 10) || 1, bar ? parseFloat(bar.dataset.progress) || 0 : 0);
  }
  function watchMailbox() {
    pages('mailbox').forEach((page) => { const npc = mailboxNpc(page); if (npc) rememberGiven(page, npc); });
  }
  function cropBoost() {
    const [dp1, dp2] = FACTS['farm.doubleprizes'];
    const dp = (hasPerk('Double Prizes I') ? dp1 / 100 : 0) + (hasPerk('Double Prizes II') ? dp2 / 100 : 0);
    const cookies = COOKIE_IDS.filter((id) => effectEnd(id)).length;
    const unseen = hasPerk('Double Prizes I') === null; // your Perks page hasn't been seen yet
    const x = cookies * FACTS['farm.cookies'];
    const parts = [dp ? `Double Prizes +${Math.round(dp * 100)}%` : '', cookies ? `cookies x${x}` : '',
      unseen ? 'perks not seen yet, so this may be low' : ''].filter(Boolean);
    return { factor: (1 + dp) * (cookies ? x : 1), text: parts.length ? `Counting:\n${tipList(parts)}` : '', cookies };
  }
  const seedOf = (o) => {
    const s = SEEDS[o.dataset.item_id || o.value];
    const ym = Number(o.dataset.ym);
    return s && ym && ym !== s[2] ? [s[0], s[1], ym] : s;
  };
  const ROMAN = ['I', 'II', 'III', 'IV'];
  const CROP_SPEED = [...FACTS['farm.quicker'].map((p, i) => [`Quicker Farming ${ROMAN[i]}`, p]),
    ...FACTS['farm.irrigation'].map((p, i) => [`Irrigation System ${ROMAN[i]}`, p])];
  function cropGrowTime(seed) {
    const base = seed[2] * 60;
    if (!base) return null;
    const fast = FACTS['farm.breakfast'] * 60;
    if ((FACTS['farm.breakfast.upto'] ? base <= fast : base < fast) && effectEnd(MEAL.breakfastBoost)) return { secs: 0, text: 'instant' };
    const off = CROP_SPEED.reduce((n, [p, pct]) => n + (hasPerk(p) ? pct : 0), 0);
    let secs = base * (1 - (off + (hasPerk('Enriched Soil') ? FACTS['farm.enriched'] : 0)) / 100);
    const [corn1, corn2] = FACTS['farm.corn'];
    const crop = item(seed[0]);
    if (crop && crop.name === 'Corn') secs *= 1 - (hasPerk('Quicker Corn I') ? corn1 / 100 : 0) - (hasPerk('Quicker Corn II') ? corn2 / 100 : 0);
    return { secs, text: durationText(secs) };
  }
  function durationText(secs) {
    const parts = [['d', 86400], ['h', 3600], ['m', 60], ['s', 1]];
    let left = Math.round(secs);
    const out = [];
    for (const [u, n] of parts) {
      const v = Math.floor(left / n);
      left -= v * n;
      if (v || out.length) out.push(v ? `${v}${u}` : '');
      if (out.length === 2) break;
    }
    return out.filter(Boolean).join(' ') || '0s';
  }
  function cropSpeedText() {
    if (hasPerk('Quicker Farming I') === null) return 'Perks not seen yet: open Perks and Farm Supply once';
    const own = [...CROP_SPEED.map(([p]) => p), 'Enriched Soil'].filter((p) => hasPerk(p));
    return own.length ? `With your:\n${tipList(own)}` : 'No perks that speed up crops';
  }
  const perksCheckedAt = () => Math.min(...Object.keys(PERK_PAGES).map((k) => (perkData()[k] || {}).at || 0));
  const readPerkNames = (root) => [...new Set([...root.querySelectorAll('.list-block li button[data-name]')]
    .filter((b) => /^\s*Unlocked\s*$/i.test(b.textContent)).map((b) => b.dataset.name))].sort();
  function savePerks(kind, names) {
    const all = perkData();
    const old = all[kind];
    const changed = !old || JSON.stringify(old.names) !== JSON.stringify(names);
    all[kind] = { names, at: Date.now() };
    store.set('perks', all);
    if (changed) keepScroll(() => tellAll(perkListeners));
  }
  let lastPerkCheck = 0;
  const PERK_BUTTONS = '.unlockbtn, .unlockbtnnc, .resetonebtn, .resetbtn, .activateperksetbtn';
  let perkWatchUntil = 0;
  document.addEventListener('click', (e) => {
    if (e.target.closest && e.target.closest(PERK_BUTTONS) && e.target.closest('.page[data-page="perks"], .page[data-page="supply"]')) {
      perkWatchUntil = Date.now() + 30 * 1000;
    }
  }, true);
  function checkPerks() {
    const live = { skill: newest('perks'), gold: newest('supply') };
    const unread = Object.values(live).some((p) => p && !p.frxPerksRead && p.querySelector('button[data-name]'));
    if (!unread && Date.now() - lastPerkCheck < 3000 && Date.now() > perkWatchUntil) return;
    lastPerkCheck = Date.now();
    const all = perkData();
    for (const [kind, page] of Object.entries(live)) {
      if (!page || !page.querySelector('button[data-name]')) continue;
      page.frxPerksRead = true;
      const names = readPerkNames(page);
      const k = all[kind];
      if (!k || JSON.stringify(k.names) !== JSON.stringify(names) || Date.now() - k.at > 3600 * 1000) savePerks(kind, names);
    }
  }
  const DATA_CHECKS = [];
  const dataCheck = (def) => DATA_CHECKS.push(def);
  const dataStatus = () => DATA_CHECKS.filter((d) => !d.feature || FEATURES.some((f) => f.id === d.feature && featureOn(f)
    && (!d.option || opt(f.id, d.option)))).map((d) => {
    try { return { ...d, ...d.status() }; } catch (e) { problem(e); return { ...d, state: 'missing', note: '' }; }
  });
  const perkStatus = (kind) => {
    const k = perkData()[kind];
    if (!k) return { state: 'missing', note: 'Not seen yet' };
    return { state: 'ok', note: `Seen ${when(k.at)}` };
  };
  dataCheck({ key: 'perks', page: 'perks.php', label: 'Perks', why: 'perk-point perks such as Friendship Primer, Double Prizes and Eagle Eye', status: () => perkStatus('skill') });
  dataCheck({ key: 'supply', page: 'supply.php', label: 'Farm Supply', why: 'gold perks such as O.M.G II, Quick Meals and Lemon Squeezer', status: () => perkStatus('gold') });
  dataCheck({ key: 'mastery', feature: 'mastery', page: 'mastery.php', label: 'Mastery', why: 'mastery counts in the Workshop, at fishing and exploring spots, and for your seeds',
    status: () => {
      const ms = masteryState();
      if (!ms.at) return { state: 'missing', note: 'Not seen yet' };
      if (Object.values(ms.items).some((m) => m.mega && m.n === 1000000)) return { state: 'old', note: 'Out of date' };
      return { state: 'ok', note: `Seen ${when(ms.at)}` };
    } });
  dataCheck({ key: 'craftworks', feature: 'place-counts', page: 'craftworks.php', label: 'Craftworks', why: 'what your Craftworks uses and makes, so your counts follow its crafting while you play',
    status: () => (craftworks ? { state: 'ok', note: `Seen ${when(craftworks.at)}` } : { state: 'missing', note: 'Not seen yet' }) });
  dataCheck({ key: 'quests', feature: 'goals', page: 'quests.php', label: 'Help Requests', why: 'your open quests and request totals, for the next steps toward the Swamp Puzzle and the Cursed Effigy',
    status: () => {
      const q = questsState();
      if (!q.at) return { state: 'missing', note: 'Not seen yet' };
      return Date.now() - q.at > 24 * 3600 * 1000 ? { state: 'old', note: `Seen ${when(q.at)}` } : { state: 'ok', note: `Seen ${when(q.at)}` };
    } });
  dataCheck({ key: 'questsDone', feature: 'uses', page: 'questscomp.php', label: 'Completed Requests', why: 'Help Requests you\'ve completed, kept off the list in Item Uses',
    status: () => {
      if (!questsDone.at) return { state: 'missing', note: 'Not seen yet' };
      const total = questsState().done;
      return total > questsDone.ids.length ? { state: 'old', note: 'Out of date' } : { state: 'ok', note: `Seen ${when(questsDone.at)}` };
    } });
  let effectsKey = '';
  function setEffects(next) {
    effects = next;
    store.set('effects', effects);
    checkEffects();
  }
  function checkEffects() {
    const now = Date.now();
    const key = Object.keys(effects).filter((id) => effects[id] > now).sort().map((id) => `${id}:${effects[id]}`).join(',')
      + JSON.stringify([Object.keys(BONUS_WORDS).map(bonus), store.get('totd', null), mealUses]);
    if (Object.values(effects).some((end) => end > now)) onTick(effectsTick, 10);
    if (key === effectsKey) return;
    effectsKey = key;
    keepScroll(() => tellAll(effectListeners));
  }
  function effectsTick() {
    checkEffects();
    return Object.values(effects).some((end) => end > Date.now());
  }
  const mealUsesLeft = (id) => mealUses[id];
  onGameResponse(/worker\.php\?go=(drinklm|explore)\b/, (text) => {
    let changed = false;
    for (const m of text.matchAll(/\(([^()<>]+?) has ([\d,]+) uses? left\)/g)) {
      const id = ITEM_BY_NAME[m[1].trim()];
      if (!id) continue;
      mealUses = { ...mealUses, [id]: { left: toCount(m[2]), at: Date.now() } };
      changed = true;
    }
    if (changed) { store.set('meal.uses', mealUses); checkEffects(); }
  });
  const MEALS_CHECKED_FOR = 60 * 60 * 1000;
  const mealsSeenAt = () => store.get('effects.at', 0);
  debugInfo(50, 'Meals running', () => {
    const running = Object.entries(effects).filter(([, end]) => end > Date.now());
    return running.length ? running.map(([id, end]) => `${itemName(id)} (${Math.round((end - Date.now()) / 60000)} min)`).join(', ') : 'none';
  });
  debugInfo(51, 'Meals last checked', () => ago(mealsSeenAt()));
  let homeRead = null;
  function refreshEffects(maxAge = Infinity, why = 'meals running, event bonuses (first time)') {
    if (!homeRead && mealsSeenAt() && Date.now() - mealsSeenAt() < maxAge) return Promise.resolve();
    if (!homeRead) {
      homeRead = fetchPage('index.php', why)
        .then((doc) => { store.set('effects.at', Date.now()); setBonuses(readBonuses(doc.body)); readTotd(doc); setEffects(readEffects(doc)); })
        .catch(() => { /* keep what we had */ })
        .finally(() => { setTimeout(() => { homeRead = null; }, 5000); });
    }
    return homeRead;
  }
  let quickMeals = { at: 0, meals: {} };
  const quickMealsNow = () => quickMeals;
  let quickRead = null;
  function readQuickMeals(fresh = false) {
    const panel = document.querySelector('#meal-picker-content');
    if (panel && readQuickPanel(panel) && !fresh) return Promise.resolve();
    if (quickMeals.at && (!fresh || Date.now() - quickMeals.at < INV_GAP)) return Promise.resolve();
    if (!quickRead) {
      quickRead = fetchPage(`worker.php?cachebuster=${Math.floor(Math.random() * 500000)}&go=get_quick_meal_display&pagewidth=${innerWidth}`, 'Quick Meals list for Eat buttons')
        .then((doc) => { readQuickPanel(doc); })
        .catch((e) => { quickMeals.at = Date.now(); problem(e, 'Reading Quick Meals failed'); }) // wait before trying again
        .finally(() => { quickRead = null; });
    }
    return quickRead;
  }
  function readQuickPanel(root) {
    const buttons = [...root.querySelectorAll('.quick-meal-item .usemealbtn[data-id]')];
    const ids = buttons.map((b) => b.dataset.id);
    if (!ids.length) return '';
    quickMeals = { at: Date.now(), meals: Object.fromEntries(buttons.map((b) => [b.dataset.id, { ...b.dataset }])) };
    for (const b of buttons) if (b.dataset.onhand !== undefined) setCount(String(b.dataset.id), Number(b.dataset.onhand));
    const found = readEffects(root);
    const info = root.querySelector('#meal-info');
    const active = info ? Number(info.dataset.activeMeals) : NaN;
    const timers = Object.keys(found).length;
    const trusted = !Number.isNaN(active) && timers >= active;
    let usesChanged = false;
    for (const b of buttons) {
      if (b.dataset.method !== 'usechargeitem') continue;
      const status = (b.closest('.quick-meal-item') || root).querySelector('.quick-meal-uses');
      const m = status && status.textContent.match(/([\d,]+)/);
      mealUses = { ...mealUses, [b.dataset.id]: { left: m ? toCount(m[1]) : 0, at: Date.now() } };
      usesChanged = true;
    }
    if (usesChanged) store.set('meal.uses', mealUses);
    const next = { ...effects };
    for (const id of ids) {
      if (found[id]) next[id] = found[id];
      else if (trusted) next[id] = 0;
    }
    if (trusted) store.set('effects.at', Date.now()); // as good as a look at Home for these meals
    setEffects(next);
    return trusted ? 'trusted' : 'partial';
  }
  let eatTap = 0;
  let panelSig = '';
  document.addEventListener('click', (e) => {
    if (e.target.closest && e.target.closest('.usemealbtn, #triplecookie-quick-meals')) eatTap = Date.now();
  }, true);
  function watchQuickPanel() {
    const panel = document.querySelector('#meal-picker-content');
    if (!panel) return;
    const sig = `${panel.innerHTML.length}:${panel.querySelectorAll('[data-countdown-to]').length}:${(panel.querySelector('#meal-info') || {}).outerHTML || ''}`;
    if (sig === panelSig) { if (eatTap && Date.now() - eatTap > 60 * 1000) eatTap = 0; return; }
    panelSig = sig;
    const result = readQuickPanel(panel);
    if (eatTap && Date.now() - eatTap < 60 * 1000) {
      eatTap = 0;
      if (result !== 'trusted') refreshEffects(0, 'meals running, after eating');
    }
  }
  onGameResponse(/worker\.php\?.*\bgo=useitem\b/, (text, url) => {
    const id = new URLSearchParams(url.split('?')[1] || '').get('id');
    if (String(text).trim() !== 'success' || !MEALS[id] || Date.now() - eatTap < 60 * 1000) return;
    noteReply(url, `meal eaten (${(item(id) || {}).name || id}), reading Home once`);
    refreshEffects(0, 'meals running, after eating outside Quick Meals');
  });
  let eating = false;
  function eatBox(m) {
    const max = Math.floor(Number(m.onhand)) || 0;
    if (max < 1 || eating) return;
    let amt = 1;
    const meal = MEALS[m.id];
    const redraw = () => {
      window.currentScroll = window.jQuery(window.mainView.activePage.container).find('.page-content').scrollTop(); // as the game does
      window.mainView.router.refreshPage();
    };
    toolkitBox(m.name, () => `<div class="frx-box-set">${meal ? `<div class="frx-box-line">${esc(mealShort(meal))}</div>` : ''}`
      + `<div class="frx-box-line">You have <b>${num(max)}</b></div>${boxAmount('amt', amt, max)}`
      + `${boxGo('go', `Use ${num(amt)}× ${esc(m.name)}`)}</div>`, (el) => {
      if (el.dataset.frxBox === 'amt') { amt = boxAmountAfter(amt, el.dataset.v, max); return; }
      if (eating) return;
      eating = true;
      closeBox();
      eatTap = Date.now();
      actionLog(`Eat ${amt}x ${m.name}: sent`);
      gameAction(m.method, { id: m.id, amt, count: amt }, `eat ${amt}x ${m.name} (your tap)`).then((text) => {
        const reply = text.trim();
        let refused = reply === 'limit' ? 'You have reached your limit on Active Effects.  You can increase this at the Farm Supply in Town.'
          : reply === 'error' ? 'You can\'t use this item again right now' : '';
        if (!refused && reply !== 'success') { // a meal that lasts a number of uses replies with JSON
          try { if (JSON.parse(reply).error) refused = 'You can\'t use this item again right now'; } catch (e) { refused = 'You can\'t use this item again right now'; }
        }
        actionLog(`Eat ${amt}x ${m.name}: ${refused ? `refused (${reply.slice(0, 40)})` : 'eaten'}`);
        if (refused) { window.myApp.alert(refused, 'Sorry!', redraw); return; }
        redraw();
        if (typeof window.getQuickMeals === 'function') window.getQuickMeals(); // the game's own reload of its panel
        else readQuickMeals(true);
      }).catch((e) => {
        problem(e, 'Eating a meal failed');
        window.myApp.alert('Could not confirm the result. Check your meals before trying again.', 'Sorry!');
      }).finally(() => { eating = false; });
    });
  }
  function watchTotd() {
    pages('npclevels').forEach((page) => {
      const card = [...page.querySelectorAll('.card-content-inner')].find((c) => /Townsfolk of the Day/i.test(c.textContent));
      const strong = card && card.querySelector('strong');
      setTotd(strong && strong.textContent.trim());
    });
  }
  function readTotd(root) {
    const after = root.querySelector('a[href="npclevels.php"] .item-after');
    setTotd(after && after.textContent.replace(/\s+/g, ' ').trim());
  }
  function setTotd(name) {
    const old = store.get('totd', null);
    if (!name || (old && old.name === name && old.day === gameDay())) return;
    store.set('totd', { name, day: gameDay() });
    checkEffects();
  }
  const homePages = () => [...PAGES].filter((p) => /^index(?:$|-)/.test(p.dataset.page || ''));
  function watchHome() {
    homePages().forEach((home) => {
      const found = readEffects(home);
      if (!home.frxBonusRead && !home.classList.contains('page-on-left')) {
        home.frxBonusRead = true;
        readTotd(home);
        setBonuses(readBonuses(home));
        store.set('effects.at', Date.now());
        setEffects(found);
        return;
      }
      home.frxBonusRead = true;
      const merged = { ...effects };
      let changed = false;
      for (const [id, end] of Object.entries(found)) if (end > (merged[id] || 0)) { merged[id] = end; changed = true; }
      if (changed) setEffects(merged);
    });
  }
  const FEATURES = [];
  const broken = new Set(); // features that threw an error; switched off until the page reloads
  const feature = (def) => FEATURES.push(def);
  const featureOn = (f) => !broken.has(f.id) && (store.peek('features')[f.id] ?? (f.defaultOn !== false));
  const isOn = (id) => FEATURES.some((f) => f.id === id && featureOn(f));
  function opt(featureId, key) {
    const f = FEATURES.find((x) => x.id === featureId);
    const o = f && (f.options || []).find((x) => x.key === key);
    const saved = store.peek('options')[`${featureId}.${key}`];
    if (o && o.choices) return o.choices.some(([v]) => v === saved) ? saved : (o.default ?? o.choices[0][0]);
    if (o && o.time) return /^\d\d:\d\d$/.test(saved) ? saved : (o.default || '');
    return saved ?? (o ? o.default !== false : true);
  }
  function setOpt(featureId, key, value) {
    const all = store.get('options', {});
    all[`${featureId}.${key}`] = value;
    store.set('options', all);
  }
  function optionsChanged() {
    document.querySelectorAll('.view-main .page').forEach((p) => { p.frxSame = {}; });
    for (const el of document.querySelectorAll('.view-main .page, .view-main .page *')) {
      for (const k of Object.keys(el)) if (/^frx\w*Sig$/.test(k)) el[k] = '';
    }
    keepScroll(() => FEATURES.forEach((f) => runFeature(f, 'scan')));
  }
  const optDefault = (o) => (o.choices ? (o.default ?? o.choices[0][0]) : o.time ? (o.default || '') : o.default !== false);
  const pickHtml = (f, o) => `<select data-frx-opt="${esc(f.id)}.${esc(o.key)}">${o.choices.map(([v, l]) => `<option value="${esc(v)}"${opt(f.id, o.key) === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
  const timeHtml = (f, o) => `<input type="time" data-frx-opt="${esc(f.id)}.${esc(o.key)}" value="${esc(opt(f.id, o.key))}">`;
  const remindKeys = (f) => new Set((f.options || []).filter((o) => o.remind).flatMap((o) => [o.key, o.at]));
  function optionsHtml(f) {
    const inRem = remindKeys(f);
    const own = (f.options || []).filter((o) => !inRem.has(o.key));
    if (!own.length) return '';
    const groups = [];
    for (const o of own) {
      const last = groups[groups.length - 1];
      if (last && last.name === (o.group || '')) last.items.push(o); else groups.push({ name: o.group || '', items: [o] });
    }
    return `<div class="frx-setting-extra frx-options">${groups.map((g) => `
      ${g.name ? `<div class="frx-opt-group">${esc(g.name)}</div>` : ''}
      <div class="${g.name && g.items.every((o) => o.label.length <= 24) ? 'frx-opt-grid' : ''}">${g.items.map((o) => {
        const other = o.needs && FEATURES.find((x) => x.id === o.needs);
        const off = other && !featureSaved(other);
        if (o.choices) {
          return `<label class="frx-opt-pick">${esc(o.label)}
        ${pickHtml(f, o)}
      </label>`;
        }
        if (o.time) {
          return `<label class="frx-opt-pick">${esc(o.label)}
        ${timeHtml(f, o)}
      </label>`;
        }
        return `<label class="${off ? 'is-off' : ''}"${other ? ` data-frx-needs="${esc(other.id)}"` : ''}>
        <input type="checkbox" data-frx-opt="${esc(f.id)}.${esc(o.key)}" ${opt(f.id, o.key) ? 'checked' : ''}${off ? ' disabled' : ''}> ${buddyLinks(esc(o.label))}${other ? ` <span class="frx-opt-needs">(with ${esc(other.name)} on)</span>` : ''}
      </label>`;
      }).join('')}</div>`).join('')}</div>`;
  }
  function runFeature(f, step) {
    if (!f[step] || !featureOn(f)) return;
    runningFeature = f; // what it registers now is its own (ownFn, onTick)
    try {
      f[step]();
    } catch (e) {
      broken.add(f.id);
      problem(e, `"${f.name}" stopped after an error; the other features keep running.`);
    } finally {
      runningFeature = null;
    }
  }
  const featureSaved = (f) => store.get('features', {})[f.id] ?? (f.defaultOn !== false);
  const onCount = () => `${FEATURES.filter(featureSaved).length} of ${FEATURES.length} on`;
  function toolkitPage(name, title, html) {
    const view = window.mainView;
    if (!view || !view.router) return;
    if (window.myApp && window.myApp.closePanel) window.myApp.closePanel(); // phones: the left menu slides away
    view.router.loadContent(`
      <div class="navbar"><div class="navbar-inner">
        <div class="left"><a href="#" class="back link"><i class="icon icon-back"></i><span>Back</span></a></div>
        <div class="center sliding">${esc(title)}</div>
        <div class="right"><a href="#" data-panel="left" class="link open-panel icon-only"><i class="icon icon-bars"></i></a></div>
      </div></div>
      <div class="pages"><div class="page" data-page="${esc(name)}"><div class="page-content">${html}</div></div></div>`);
  }
  function openToolkit() {
    toolkitPage('frx-toolkit', TOOLKIT, `
        <div class="content-block frx-tk-intro">
          <div>${TAG} Version ${esc(VERSION)}</div>
          <ul class="frx-tk-help">
            <li>Tap a category to see its features, and a feature's name to see its options.</li>
            <li>A feature's switch turns it on or off.</li>
            <li>Changes show as pages load. Reload the game to see them everywhere.</li>
          </ul>
          <div class="frx-tk-tools"><input type="text" class="frx-tk-find" placeholder="Find a feature or option" autocomplete="off">
            <a href="javascript:;" class="frx-chip frx-toggle frx-tk-all"></a></div>
        </div>
        <div class="frx-tk-list">${tkCat('reminders', 'Reminders', 'fa-bell', remindersHtml())}${SETTINGS_CATS.map(([name, icon], i) => {
    // A feature says which category it's in (category); one that doesn't, or names one not listed, is in the last.
    const feats = FEATURES.filter((f) => (SETTINGS_CATS.some(([n]) => n === f.category) ? f.category === name : i === SETTINGS_CATS.length - 1));
    return feats.length ? tkCat(name.toLowerCase().replace(/[^a-z]+/g, '-'), name, icon, feats.map(tkFeat).join('')) : '';
  }).join('')}
        </div>`);
  }
  const SETTINGS_CATS = [['Farm', 'fa-seedling'], ['Kitchen and meals', 'fa-utensils'], ['Town', 'fa-store'], ['Explore, fish and mine', 'fa-map'],
    ['Townsfolk and quests', 'fa-comments'], ['Items and mastery', 'fa-box-open'], ['The Toolkit', 'fa-screwdriver-wrench']];
  const tkCat = (slug, name, icon, body) => `
          <div class="frx-tk-cat" data-frx-fold-box="settings.cat.${slug}" data-frx-fold-closed>
            <div class="frx-tk-cathead" data-frx-fold="settings.cat.${slug}"><i class="fa-solid fa-fw ${icon}"></i> ${esc(name)}<span class="frx-tk-catn"></span></div>
            <div class="frx-fold-body frx-tk-catbody">${body}</div>
          </div>`;
  const findText = (...parts) => esc(parts.filter(Boolean).join(' ').toLowerCase());
  const tkFeat = (f) => `
          <div class="frx-tk-feat" data-frx-fold-box="settings.${esc(f.id)}" data-frx-fold-closed
            data-frx-find="${findText(f.name, f.summary, f.description, ...(f.options || []).filter((o) => !remindKeys(f).has(o.key)).map((o) => `${o.group || ''} ${o.label}`))}">
            <div class="list-block"><ul><li><div class="item-content"><div class="item-inner">
              <div class="item-title frx-tk-name" data-frx-fold="settings.${esc(f.id)}">
                <span class="frx-tk-title">${esc(f.name)}<span class="frx-fold-count"></span></span><span class="frx-tk-dot" title="Options changed from the defaults"></span>
                <span class="frx-tk-sum">${esc(f.summary || '')}</span>
              </div>
              <div class="item-after"><label class="label-switch"><input type="checkbox" data-frx-feature="${esc(f.id)}" ${featureSaved(f) ? 'checked' : ''}>
                <div class="checkbox"></div></label></div>
            </div></div></li></ul></div>
            <div class="frx-fold-body frx-tk-opts frx-setting" data-frx-for="${esc(f.id)}">
              <div class="frx-tk-what">${esc(f.description || f.summary || '')}</div>
              ${optionsHtml(f)}
              <a class="frx-link frx-tk-more" href="${FEATURES_URL}#${f.name.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-')}" target="_blank" rel="noopener">Details: what it shows, and where its data comes from</a>
            </div>
          </div>`;
  function gamePushNote(kind) {
    if (!kind) return '';
    const link = gameLink('Change Notification Settings');
    const seen = gamePushOn(kind);
    const what = seen === undefined ? `see ${link}`
      : `${gamePush.name[kind] ? `"${esc(gamePush.name[kind])}" is` : 'it is'} <b>${seen ? 'on' : 'off'}</b> in ${link}`;
    return `<span class="frx-tk-sum">The game's Android and iOS apps send this too${SEP}${what}${gamePushGives(kind) ? `${SEP}on this device the game's one is used` : ''}</span>`;
  }
  const remindersHtml = () => `
            <div class="frx-tk-rem" data-frx-find="${findText('reminder voice volume loud quiet sound')}">
              <div class="frx-tk-remname">Voice volume<span class="frx-tk-sum">For every reminder given with a voice</span></div>
              <div class="frx-tk-remhow frx-opt-pick"><select class="frx-tk-vol">${REMIND_VOLUMES.map((v) => `<option value="${v}"${remindVolume() === v ? ' selected' : ''}>${v}%</option>`).join('')}</select></div>
            </div>` + FEATURES.flatMap((f) => (f.options || []).filter((o) => o.remind).map((o) => {
    const at = o.at && f.options.find((x) => x.key === o.at);
    return `
            <div class="frx-tk-rem" data-frx-of="${esc(f.id)}" data-frx-find="${findText('reminder', o.remind, f.name, at && at.label)}">
              <div class="frx-tk-remname">${esc(o.remind)}<span class="frx-tk-sum">${esc(f.name)}${at ? `${SEP}${esc(at.label)}` : ''}</span>${gamePushNote(o.push)}</div>
              <div class="frx-tk-remhow frx-opt-pick">${pickHtml(f, o)}${at ? ` <label>at ${timeHtml(f, at)}</label>` : ''}</div>
            </div>`;
  })).join('');
  function tkState(page) {
    const on = (id) => { const f = FEATURES.find((x) => x.id === id); return !!f && featureSaved(f); };
    page.querySelectorAll('.frx-tk-cat').forEach((cat) => {
      const feats = [...cat.querySelectorAll('.frx-tk-feat')];
      const rems = [...cat.querySelectorAll('.frx-tk-rem[data-frx-of]')];
      rems.forEach((r) => r.classList.toggle('is-off', !on(r.dataset.frxOf)));
      cat.querySelector('.frx-tk-catn').textContent = feats.length
        ? `${feats.filter((el) => el.querySelector('[data-frx-feature]').checked).length} / ${feats.length} on`
        : `${rems.filter((r) => r.querySelector('select').value !== 'off').length} on`;
    });
    for (const f of FEATURES) {
      const dot = page.querySelector(`.frx-tk-feat[data-frx-fold-box="settings.${CSS.escape(f.id)}"] .frx-tk-dot`);
      if (dot) dot.classList.toggle('is-on', (f.options || []).some((o) => !remindKeys(f).has(o.key) && opt(f.id, o.key) !== optDefault(o)));
    }
  }
  function tkFind(page, text) {
    const words = text.toLowerCase().split(/\s+/).filter(Boolean);
    page.querySelector('.frx-tk-list').classList.toggle('frx-tk-finding', !!words.length);
    page.querySelectorAll('[data-frx-find]').forEach((el) => el.classList.toggle('frx-tk-miss', !words.every((w) => el.dataset.frxFind.includes(w))));
    page.querySelectorAll('.frx-tk-cat').forEach((cat) => cat.classList.toggle('frx-tk-miss', !!words.length && !cat.querySelector('[data-frx-find]:not(.frx-tk-miss)')));
  }
  const FEATURES_URL = 'https://github.com/SentaiBrad/FarmRPG-Toolkit/blob/main/FEATURES.md';
  function tkAllLabel(page) {
    const btn = page.querySelector('.frx-tk-all');
    if (!btn) return;
    const anyFolded = !!page.querySelector('.frx-tk-list .is-folded');
    btn.innerHTML = anyFolded ? '<i class="fa-solid fa-angles-down"></i> Open all' : '<i class="fa-solid fa-angles-up"></i> Fold all';
  }
  function wireToolkit(page) {
    if (page.frxWired) return;
    page.frxWired = true;
    page.addEventListener('change', (e) => {
      if (e.target.classList.contains('frx-tk-vol')) {
        store.set('reminders.volume', Number(e.target.value));
        if (window.speechSynthesis) window.speechSynthesis.cancel();
        remindSay('Voice volume'); // so you hear what you picked
        return;
      }
      const key = e.target.dataset.frxOpt;
      if (key) {
        const all = store.get('options', {});
        all[key] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        store.set('options', all);
        remakeReminders(true); // a reminder's way or time may have changed
        tkState(page);
        optionsChanged(); // the pages kept open behind it follow at once
        return;
      }
      const id = e.target.dataset.frxFeature;
      if (!id) return;
      const next = store.get('features', {});
      next[id] = e.target.checked;
      store.set('features', next);
      document.querySelectorAll('.frx-tk-count').forEach((el) => { el.textContent = onCount(); });
      page.querySelectorAll(`label[data-frx-needs="${id}"]`).forEach((l) => {
        l.classList.toggle('is-off', !e.target.checked);
        l.querySelector('input').disabled = !e.target.checked;
      });
      tkState(page);
    });
    page.addEventListener('input', (e) => { if (e.target.classList.contains('frx-tk-find')) tkFind(page, e.target.value); });
    FEATURES.forEach((f) => {
      if (!f.settings) return;
      try { f.settings(page.querySelector(`[data-frx-for="${f.id}"]`)); } catch (e) { problem(e); }
    });
    page.querySelectorAll('.frx-tk-opts').forEach((box) => {
      const more = box.querySelector('.frx-tk-more');
      if (more) box.append(more);
      const n = box.querySelectorAll('input, select').length;
      const count = box.closest('.frx-tk-feat').querySelector('.frx-fold-count');
      if (count) count.textContent = n ? ` (${n})` : '';
    });
    applyFolds(page);
    tkAllLabel(page);
    tkState(page);
    page.addEventListener('click', (e) => {
      if (e.target.closest('.frx-tk-all')) {
        e.preventDefault();
        foldAllIn('settings.', !page.querySelector('.frx-tk-list .is-folded'));
      }
      requestAnimationFrame(() => tkAllLabel(page)); // after core's fold handler has run
    });
  }
  function settingsPanel() {
    document.querySelectorAll('.page[data-page="frx-toolkit"]').forEach(wireToolkit);
    pages('settings').forEach((page) => {
      if (page.querySelector('.frx-tk-entry')) return;
      const anchor = titleBlock(page, /Available Settings/i) || page.querySelector('.page-content > *');
      if (!anchor) return;
      anchor.insertAdjacentHTML('beforebegin', `
        <div class="content-block-title frx-tk-entry">${esc(TOOLKIT)}</div>
        <div class="list-block frx-tk-entry"><ul><li>
          <a href="javascript:;" class="item-link frx-tk-open">
            <div class="item-content"><div class="item-inner">
              <div class="item-title"><i class="fa-solid fa-fw fa-screwdriver-wrench"></i> ${esc(TOOLKIT)}
                <span class="frx-tk-tag">Toolkit</span></div>
              <div class="item-after frx-tk-count">${onCount()}</div>
            </div></div>
          </a></li></ul></div>`);
    });
  }
  const CORE_CSS = `
    body {
      --frx-text: #1f1f1f; --frx-strong: #000; --frx-muted: #474747; --frx-faint: #6b6b6b;
      --frx-surface: #f6f6f6; --frx-surface-2: #fff; --frx-border: #c8c8c8; --frx-border-soft: #e4e4e4;
      --frx-shadow: rgba(0,0,0,.18); --frx-scrim: rgba(0,0,0,.35); --frx-dot-off: #9a9a9a;
      --frx-good: #1e6b2a; --frx-good-bg: #e6f2e7; --frx-good-border: #93c49a;
      --frx-warn: #9a4600; --frx-warn-bg: #fdf1e3; --frx-warn-border: #e0b07c;
      --frx-gold: #7a5300; --frx-love: #9c1d4f; --frx-like: #1e6b2a; --frx-bad: #b3261e;
      --frx-amt: #1e6b2a; --frx-mult: #7a5300;
      --frx-link: #4f46d8; --frx-tag: #55309a; --frx-tag-border: #bba5dc; --frx-tag-bg: #efe8fa; --frx-tip: #2c58b8;
      /* Rarity scale (mastery tiers only): poor, uncommon, rare, epic, legendary, mythic. */
      --frx-r-poor: #6b6b6b; --frx-r-uncommon: #1f7a12; --frx-r-rare: #0b5bb5; --frx-r-epic: #7b2cbf;
      --frx-r-legendary: #b35400; --frx-r-mythic: #b3123c;
    }
    body.layout-dark {
      --frx-text: #e8e8e8; --frx-strong: #fff; --frx-muted: #b8b8b8; --frx-faint: #9e9e9e;
      --frx-surface: #1c1c1c; --frx-surface-2: #1f1f1f; --frx-border: #444; --frx-border-soft: #2c2c2c;
      --frx-shadow: rgba(0,0,0,.5); --frx-scrim: rgba(0,0,0,.6); --frx-dot-off: #777;
      --frx-good: #81c784; --frx-good-bg: #22331f; --frx-good-border: #3f5f3f;
      --frx-warn: #ffb74d; --frx-warn-bg: #2e2312; --frx-warn-border: #6b4a1a;
      --frx-gold: #ffd54f; --frx-love: #ef9a9a; --frx-like: #a5d6a7; --frx-bad: #ff5252;
      --frx-amt: #9ef07a; --frx-mult: #ffd166;
      --frx-link: #b9b3ff; --frx-tag: #b08cff; --frx-tag-border: #4a3870; --frx-tag-bg: #2b2340; --frx-tip: #9db8ff;
      --frx-r-poor: #9d9d9d; --frx-r-uncommon: #4ee43a; --frx-r-rare: #4aa3ff; --frx-r-epic: #c27cff;
      --frx-r-legendary: #ff9a3c; --frx-r-mythic: #ff5f7e;
    }
    /* Text sizes, one per kind of text (core audit D1, 2026-11-26). The game's own size where the game has that kind
       of text (STYLE-GUIDE.md "Text size"): a list row's name and its right side 17px; card text, section titles and
       the count after a name 14px; a line under a name 11px (--frx-under, 12px on phones). The Toolkit's own notes
       13px and small labels (the Toolkit tag, chips' words) 12px aren't revisited against the game yet. Every core
       piece and feature uses these, never a typed size. */
    body { --frx-size-name: 17px; --frx-size-body: 14px; --frx-size-note: 13px; --frx-size-small: 12px; --frx-under: 11px; }
    @media (max-width: ${PHONE_W}px) { body { --frx-under: 12px; } }
    /* Meaning colours as classes (core audit D2): text in one of the palette's meaning colours, for words whose colour
       says something (a gift tier, harmful in red). Instead of style="color:...". */
    .frx-c-good { color: var(--frx-good) !important; } .frx-c-warn { color: var(--frx-warn) !important; }
    .frx-c-gold { color: var(--frx-gold) !important; } .frx-c-love { color: var(--frx-love) !important; }
    .frx-c-like { color: var(--frx-like) !important; } .frx-c-bad { color: var(--frx-bad) !important; }
    .frx-c-faint { color: var(--frx-faint) !important; }
    .frx-c-muted { color: var(--frx-muted) !important; }
    .frx-icon { width: 20px !important; height: 20px !important; vertical-align: middle; }
    .frx-text { font-size: var(--frx-size-small); padding: 2px 3px; border: 1px solid var(--frx-border); border-radius: 3px; }
    /* The "Toolkit" tag marks what the Toolkit adds to a game page (before a note or card; frx-tk-tag after a name).
       frx-note: a one-line note on a game page (what's counted, how old, where to update it). Every feature uses
       these two instead of its own copy. */
    .frx-tag, .frx-tk-tag { padding: 1px 6px; border: 1px solid var(--frx-tag-border); border-radius: 8px;
      font-size: var(--frx-size-small); font-weight: bold; text-transform: uppercase; color: var(--frx-tag); }
    .frx-tag { margin-right: 6px; }
    .frx-tk-tag { margin-left: 6px; padding: 0 6px; vertical-align: middle; }
    .frx-note { margin: 10px 15px; font-size: var(--frx-size-note); line-height: 1.45; color: var(--frx-text); } /* notes carry steps and counts: never grey */
    /* frx-card: a summary card above a list (Locksmith totals, Temple summary). frx-sub: a smaller line inside a card
       or box (what's missing, where to update it), in the text colour. */
    .frx-card { margin: 10px 15px; padding: 10px 12px; border: 1px solid var(--frx-border); border-radius: 8px;
      background: var(--frx-surface); color: var(--frx-text); font-size: var(--frx-size-body); }
    .frx-sub { margin-top: 4px; font-size: var(--frx-size-note); color: var(--frx-text); } /* carries counts and steps: never grey */
    /* frx-chip: an item picture and an amount, in a rounded box (what a bundle or container gives). */
    .frx-chip { display: inline-flex; align-items: center; gap: 4px; margin: 1px 4px 1px 0; padding: 0 7px 0 4px;
      border: 1px solid var(--frx-border); border-radius: 10px; background: var(--frx-surface); color: var(--frx-text);
      white-space: nowrap; line-height: 20px; }
    .frx-chip img { width: 16px !important; height: 16px !important; }
    /* A chip you tap to switch something of the Toolkit's on or off (a toggle or a chosen filter): on is the Toolkit's
       violet border and icon; the words keep the text colour. */
    .frx-chip.frx-toggle { cursor: pointer; font-weight: normal; }
    .frx-chip.frx-toggle { color: var(--frx-text) !important; }
    .frx-chip.is-busy, .frx-craft-now.is-busy { opacity: .6; pointer-events: none; } /* its action is on its way ("Collecting…") */
    /* Hide chat (hideChatWhen): the game's chat panel gone and its 80% page area full width, from the same width as the game's. */
    @media (min-width: ${CHAT_W}px) {
      body.frx-chat-hidden #desktopchatpanel { display: none !important; }
      body.frx-chat-hidden .views { width: 100% !important; }
    }
    .frx-popup-cog { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); } /* sizePopup's gear */
    /* placeInBar: the Toolkit's buttons in the page's top bar, after Back. */
    .frx-inbar { position: absolute; top: 50%; transform: translateY(-50%); z-index: 2; display: flex; align-items: center; gap: 6px; white-space: nowrap; }
    .frx-inbar.is-away, .navbar-inner.navbar-on-left > .frx-inbar, .navbar-inner.navbar-on-right > .frx-inbar { display: none; }
    .frx-inbar-line { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 12px 15px 0; }
    /* A chip for something that may come (a grab bag's random pick): dashed, in the text colour (it carries an amount). */
    .frx-chip.is-maybe { border-style: dashed; }
    .frx-chip.is-max { color: var(--frx-bad) !important; border-color: var(--frx-bad); } /* capClass(): over your cap */
    /* itemChip(): a chip that opens its item page reads as a chip, not as the game's link text. */
    a.frx-chip { text-decoration: none !important; }
    a.frx-chip:not(.is-max):not(.frx-act):not(.frx-toggle) { color: var(--frx-text) !important; }
    a.frx-chip:not(.frx-act):not(.frx-toggle):hover { border-color: var(--frx-tag-border); }
    /* countsCardHtml(): a card of your counts (tiles, list, pictures). */
    .frx-ic-title { display: flex; align-items: center; margin-top: 16px; } /* a little closer to what's above (Brad, 2026-12-08) */
    .frx-ic-card { border: 1px solid var(--frx-tag-border) !important; }
    .frx-ic-wait { padding: 10px 12px; font-size: var(--frx-size-note); color: var(--frx-text); }
    .frx-ic-tile, .frx-ic-row, .frx-ic-pic { color: var(--frx-text) !important; text-decoration: none !important; } /* not the game's link green */
    .frx-ic-none { font-size: var(--frx-size-small); color: var(--frx-muted); }
    /* Card size (countSize(): Extra small, Small, Large, Extra large; Brad, 2026-12-09): --frx-ick scales pictures,
       text and tile widths; Small (1) is the size the cards always had. */
    .frx-sz-xs { --frx-ick: 0.8; } .frx-sz-l { --frx-ick: 1.3; } .frx-sz-xl { --frx-ick: 1.6; }
    .frx-ic-tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(calc(92px * var(--frx-ick, 1)), 1fr)); gap: 5px; padding: 8px; }
    .frx-ic-tile { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 6px 4px 5px; border-radius: 8px;
      border: 1px solid var(--frx-border); font-size: var(--frx-size-small); }
    .frx-ic-tile img { width: calc(36px * var(--frx-ick, 1)); height: calc(36px * var(--frx-ick, 1)); }
    .frx-ic-tile, .frx-ic-tile .frx-ic-name, .frx-ic-pic { font-size: calc(var(--frx-size-small) * var(--frx-ick, 1)) !important; }
    .frx-ic-row, .frx-ic-row .frx-ic-name { font-size: calc(var(--frx-size-note) * var(--frx-ick, 1)) !important; }
    .frx-ic-row .frx-count { font-size: calc(var(--frx-size-small) * var(--frx-ick, 1)) !important; }
    .frx-ic-tile.is-max, .frx-ic-pic.is-max { border-color: var(--frx-bad); }
    .frx-ic-name { color: var(--frx-text); text-align: center; line-height: 1.2; font-size: var(--frx-size-small); }
    .frx-ic-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(calc(180px * var(--frx-ick, 1)), 1fr)); gap: 2px 12px; padding: 8px 10px; }
    .frx-ic-row { display: flex; align-items: center; gap: 6px; font-size: var(--frx-size-note); min-width: 0; }
    .frx-ic-row img { width: calc(22px * var(--frx-ick, 1)); height: calc(22px * var(--frx-ick, 1)); flex: none; }
    /* The whole name, wrapping to a second line when it's long ("Shimmer Q…" cut it; Brad, 2026-12-11: never cut). */
    .frx-ic-row .frx-ic-name { flex: 1; min-width: 0; text-align: left; line-height: 1.2; overflow-wrap: anywhere; font-size: var(--frx-size-note); }
    .frx-ic-row .frx-count { flex: none; font-size: var(--frx-size-small); }
    /* Reminders (showReminderNote): the Toolkit's notes, bottom right, above the game. */
    .frx-reminders { position: fixed; right: 12px; bottom: 60px; z-index: 30000; display: flex; flex-direction: column; gap: 6px; max-width: min(420px, calc(100vw - 24px)); }
    .frx-reminder { padding: 8px 12px; border: 1px solid var(--frx-tag-border); border-radius: 8px; background: var(--frx-surface);
      box-shadow: 0 2px 8px var(--frx-shadow); font-size: var(--frx-size-note); color: var(--frx-text); }
    .frx-reminder-x { margin-left: 10px; color: var(--frx-text) !important; text-decoration: none !important; font-size: var(--frx-size-body); }
    /* Cooking Help: when each of the game's four Kitchen buttons is next ready, a line under the row. */
    .frx-cook-timers { display: flex; font-size: var(--frx-size-note); color: var(--frx-text); }
    .frx-cook-timers > span { flex: 1; text-align: center; padding: 3px 0 5px; }
    .frx-cook-ready { color: var(--frx-good); font-weight: bold; }
    /* placeBeside(): beside a game control on a wide screen (C), a small card under its row otherwise (B). */
    /* A card either way (Brad, 2026-11-28): beside the control on a wide screen, under its row on a phone. */
    .frx-beside { box-sizing: border-box; padding: 6px 12px; border: 1px solid var(--frx-border); border-radius: 8px;
      background: var(--frx-surface); text-align: left; font-size: var(--frx-size-note); line-height: 1.45; color: var(--frx-text); }
    .frx-beside:not(.frx-beside-wide) { margin: 0 15px 10px; }
    .frx-beside-wide { position: absolute; transform: translateY(-50%); z-index: 2; }
    /* Its ⓘ text opened beside the control: the card grows over the page, so nothing below moves. */
    .frx-beside-wide.is-open { box-shadow: 0 2px 8px var(--frx-shadow); transform: translateY(-24px); }
    /* faceSelect(): the game's own label over a drop-down whose options carry the Toolkit's counts. */
    /* The game's menus fade every change over 0.2 s (.newinput): without the colour left out of that, a menu the
       game has just redrawn (My Kitchen after Collect All) showed its long option text fading out beside the label
       (Brad, 2026-12-05). Its border and background keep the game's fade. */
    select.frx-faced { color: transparent !important; transition-property: background-color, border-color, box-shadow, outline-color !important; }
    select.frx-faced option { color: var(--frx-face); }
    select option.frx-opt-max { color: var(--frx-bad); }
    .frx-face { position: absolute; box-sizing: border-box; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; pointer-events: none; }
    .frx-face.is-max { color: var(--frx-bad) !important; }
    /* settingsCog() and seedOrderHtml(): small icons in the Toolkit's link colour; the order menu is the game's own
       select laid invisibly over its icon (tap the icon, get the menu). */
    .frx-cog, .frx-seed-order { position: relative; display: inline-block; margin: 0 6px; color: var(--frx-link) !important;
      text-decoration: none !important; font-size: var(--frx-size-body); vertical-align: middle; }
    .frx-seed-order select { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
    .frx-farm-tools { display: inline-flex; flex: none; align-items: center; margin: 0 4px 0 auto; }
    /* On a phone the game's "Selected Seeds:" was 3px short of one line: the icons' outer margins give it that. */
    @media (max-width: ${PHONE_W}px) { .frx-farm-tools { margin-right: 0; } .frx-farm-tools > :first-child { margin-left: 2px; } }
    .frx-ic-title .frx-ic-action { margin-left: auto; text-transform: none; }
    .frx-ic-compact .frx-ic-action { margin-top: 6px; text-align: center; }
    .frx-ic-compact { margin: 8px 0 0 !important; padding: 6px 8px 7px; }
    .frx-ic-pictures { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 3px 6px; align-items: center; }
    .frx-ic-pictures .frx-tag { justify-self: start; margin: 0; }
    .frx-ic-head { justify-self: start; display: inline-flex; align-items: center; }
    /* A tile with its own button: the link's parts lay out as the tile's own, the button under them (or at the end of
       a list row); the pictures layout stacks it under the count. */
    .frx-ic-link { display: contents; color: inherit !important; text-decoration: none !important; }
    .frx-ic-has-act > .frx-act { margin: 3px 0 0; }
    .frx-ic-row.frx-ic-has-act > .frx-act { margin: 0 0 0 6px; flex: none; }
    .frx-ic-pic.frx-ic-has-act { flex-wrap: wrap; }
    /* foldGameList(): the game's list folded under one row of ours (the game's own row height, so it's easy to tap). */
    .frx-gl-fold.is-folded > ul > li:not(.frx-gl-toggle):not(.frx-gl-keep) { display: none !important; }
    .frx-gl-toggle { cursor: pointer; list-style: none; }
    .frx-gl-toggle::before { display: none !important; } /* a fold label's "▸" (it has the chevron), which sat on a line of its own */
    .frx-gl-toggle .item-title { white-space: normal; font-size: var(--frx-size-body); color: var(--frx-text); }
    .frx-gl-toggle .frx-gl-open, .frx-gl-fold.is-folded .frx-gl-toggle .frx-gl-shut { display: inline; }
    .frx-gl-toggle .frx-gl-shut, .frx-gl-fold.is-folded .frx-gl-toggle .frx-gl-open { display: none; }
    .frx-gl-toggle .item-after i { transition: transform .15s; transform: rotate(180deg); }
    .frx-gl-fold.is-folded .frx-gl-toggle .item-after i { transform: none; }
    /* A settings gear on a card (optionsCog): a big enough target for a finger without looking big (padding, pulled
       back with a negative margin), more on a phone (Brad, 2026-12-09: careful with buttons on a phone). */
    .frx-opt-cog { padding: 8px; margin: -8px -2px -8px 2px; cursor: pointer; }
    @media (max-width: ${PHONE_W}px) { .frx-opt-cog { padding: 12px; margin: -12px -6px -12px 0; } }
    .frx-ic-pic { display: flex; align-items: center; gap: 4px; font-size: var(--frx-size-small); line-height: 20px; white-space: nowrap; }
    .frx-ic-pic img { width: calc(20px * var(--frx-ick, 1)); height: calc(20px * var(--frx-ick, 1)); flex: none; }
    .frx-sz-l .frx-ic-pictures, .frx-sz-xl .frx-ic-pictures { grid-template-columns: repeat(2, minmax(0, 1fr)); } /* bigger: two across, so nothing is cut */
    .frx-chip.frx-toggle.is-on { border-color: var(--frx-tag); box-shadow: inset 0 0 0 1px var(--frx-tag); }
    .frx-chip.frx-toggle.is-on i { color: var(--frx-tag); }
    /* A chip you tap to do something on the page (fill in an amount): a button, not a link to another page. */
    .frx-chip.frx-act { cursor: pointer; font-weight: normal; padding: 0 8px; color: var(--frx-text) !important; text-decoration: none !important; }
    /* The Toolkit's box (toolkitBox): centred like the game's own, the Toolkit's violet frame. */
    .frx-box-dim { position: fixed; inset: 0; z-index: 100001; background: var(--frx-scrim); display: flex; align-items: center; justify-content: center; padding: 12px; }
    .frx-box { width: 300px; max-width: 100%; max-height: 100%; display: flex; flex-direction: column; background: var(--frx-surface-2); color: var(--frx-text);
      border: 1px solid var(--frx-tag-border); border-radius: 13px; box-shadow: 0 8px 30px var(--frx-shadow); overflow: hidden; font-size: var(--frx-size-body); line-height: 1.35; text-transform: none; }
    .frx-box-top { padding: 12px 15px 8px; text-align: center; flex: none; }
    .frx-box-title { margin-top: 4px; font-size: var(--frx-size-name); font-weight: bold; color: var(--frx-strong); }
    .frx-box-body { overflow-y: auto; flex: 1 1 auto; }
    .frx-box-set { padding: 0 15px 8px; }
    .frx-box a { color: var(--frx-text) !important; text-decoration: none !important; cursor: pointer; }
    .frx-box-pick { display: flex; border: 1px solid var(--frx-tag-border); border-radius: 8px; overflow: hidden; margin-bottom: 6px; }
    .frx-box-pick a { flex: 1; text-align: center; padding: 7px 4px; font-size: var(--frx-size-note); }
    .frx-box-pick a.is-on { background: var(--frx-tag-bg); color: var(--frx-tag) !important; font-weight: bold; }
    .frx-box-switch { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 7px 0; font-size: var(--frx-size-note); }
    .frx-box-switch i { flex: none; width: 36px; height: 20px; border-radius: 10px; background: var(--frx-dot-off); position: relative; }
    .frx-box-switch i::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%; background: #fff; transition: left .12s; }
    .frx-box-switch.is-on i { background: var(--frx-tag); }
    .frx-box-switch.is-on i::after { left: 18px; }
    .frx-box-amt { display: flex; align-items: center; justify-content: center; gap: 16px; margin: 8px 0; }
    .frx-box-amt b { min-width: 3em; text-align: center; font-size: var(--frx-size-name); color: var(--frx-strong); }
    .frx-box-amt .frx-chip { min-width: 34px; text-align: center; font-weight: bold; }
    .frx-box-go { display: block; margin: 8px 0 4px; padding: 9px 0; text-align: center; border-radius: 6px; font-weight: bold;
      background: var(--frx-good-bg); border: 1px solid var(--frx-good-border); color: var(--frx-good) !important; }
    .frx-box-line { margin: 2px 0; font-size: var(--frx-size-note); text-align: center; }
    .frx-box-list { border-top: 1px solid var(--frx-border); }
    .frx-box-choice { display: flex; align-items: center; gap: 10px; padding: 9px 15px; border-bottom: 1px solid var(--frx-border-soft); }
    .frx-box-choice small { display: block; font-size: var(--frx-size-small); color: var(--frx-muted); }
    .frx-box-choice i { flex: none; width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--frx-dot-off); box-sizing: border-box; }
    .frx-box-choice.is-on { background: var(--frx-tag-bg); }
    .frx-box-choice.is-on i { border-color: var(--frx-tag); background: radial-gradient(var(--frx-tag) 45%, transparent 50%); }
    .frx-box-close { flex: none; display: block; text-align: center; padding: 11px 0; font-size: var(--frx-size-name); color: var(--frx-link) !important; border-top: 1px solid var(--frx-border); }
    /* The button that opens a list's sort box, at the right of the list's own title line. */
    .frx-sort-at { float: right; margin-top: -4px; text-transform: none; letter-spacing: 0; font-weight: normal; }
    /* The game's title cuts off what sticks out of it (its overflow, for a long title's "..."), and the button is taller
       than the title: its edges were cut (Brad, 2026-12-21, the Workshop). */
    .content-block-title:has(> .frx-sort-at), .content-block-title.frx-ic-title { overflow: visible; } /* a count card's title: its gear's tap area */
    @media (max-width: ${PHONE_W}px) { .frx-sort-at { margin-top: -7px; } } /* its 30px phone height ends above the list */
    .frx-sort-btn b { color: var(--frx-tag); }
    .frx-chip.frx-act:hover { border-color: var(--frx-tag-border); }
    /* Every line the Toolkit adds under a name (shop rows, Temple chains, mines, "Things found here", mailbox items):
       --frx-under, the game's own size for that kind of line (11px; 12px on phones, Brad, 2026-11-22; set above). */
    /* rowLine(): a line under a list row's name (shops, goal parts); features add their own spacing. */
    /* A Toolkit line on a row the game has switched off (Town's locked places: .item-content.disabled is dimmed to
       .55 and takes no clicks, so a chip there was dimmed too and its clicks went to the game's link behind it;
       Brad, 2026-12-06). The game's parts keep their dimming, each on its own; the Toolkit's line is full strength
       and takes clicks. */
    .item-content.disabled:has(.frx-row-line) { opacity: 1; }
    .item-content.disabled:has(.frx-row-line) > .item-media,
    .item-content.disabled:has(.frx-row-line) .item-after { opacity: .55; }
    .item-content.disabled:has(.frx-row-line) .item-title { color: color-mix(in srgb, currentColor 55%, transparent); }
    .item-content.disabled .frx-row-line { pointer-events: auto; }
    .frx-row-line { margin: 3px 0 2px; font-size: var(--frx-under); font-weight: normal; line-height: 1.45; color: var(--frx-text); white-space: normal; }
    /* The game's rewards popup after opening containers (its showOpenItemResults; Brad, 2026-12-05: the amounts butt
       up against the scroll bar): room on the right once the list scrolls. The game sets tabindex on the list only
       then, so a short list keeps its look. !important: the game's padding is inline, in the reply. */
    .modal .open-item-rewards[tabindex] { padding-right: 10px !important; }
    /* A tooltip shown by a tap or hold on a phone (watchTouchTips): the game's popup look, above everything. */
    .frx-bubble { position: fixed; z-index: 20000; max-width: min(320px, calc(100vw - 16px));
      max-height: calc(100vh - 16px); overflow-y: auto; overscroll-behavior: contain; padding: 6px 9px;
      border: 1px solid var(--frx-border); border-radius: 8px; background: var(--frx-surface-2); color: var(--frx-text);
      box-shadow: 0 2px 8px var(--frx-shadow); font-size: var(--frx-size-note); line-height: 1.4; white-space: pre-line; text-align: left; }
    /* Folding (data-frx-fold labels, data-frx-fold-box boxes): a folded box hides its body and shows its count. */
    [data-frx-fold] { cursor: pointer; }
    /* The arrow that says it folds: ▾ open, ▸ folded. */
    [data-frx-fold]::before { content: '▾'; display: inline-block; width: 1em; font-size: .85em; text-align: left; }
    .is-folded [data-frx-fold]::before { content: '▸'; }
    .frx-fold-count { display: none; font-weight: normal; }
    .is-folded .frx-fold-count { display: inline; }
    .is-folded .frx-fold-body { display: none !important; }
    .frx-lead { margin-right: 2px; color: var(--frx-muted); } /* grey lead-in words before chips ("Inside:") */
    .frx-count { white-space: nowrap; } /* countHtml(): "1,228 / 5,078" */
    .frx-count.is-max, .frx-count .is-max { color: var(--frx-bad); }
    .frx-count-over { color: var(--frx-warn); font-weight: bold; white-space: nowrap; }
    /* masteryBadge(): bold, coloured by the game's Mastery page group on an MMO-style rarity scale: t0 No Tier (poor),
       t1 Tier I (common), t2 Tier II (uncommon), t3 Tier III (M) (rare), t4 Tier IV (GM) (epic),
       t5 Tier V (MM) (legendary), t6 Mega Mastered (mythic). */
    .frx-ms { white-space: nowrap; font-weight: bold; color: var(--frx-text); }
    .frx-ms.t0 { color: var(--frx-r-poor); }
    .frx-ms.t1 { color: var(--frx-text); }
    .frx-ms.t2 { color: var(--frx-r-uncommon); }
    .frx-ms.t3 { color: var(--frx-r-rare); }
    .frx-ms.t4 { color: var(--frx-r-epic); }
    .frx-ms.t5 { color: var(--frx-r-legendary); }
    .frx-ms.t6 { color: var(--frx-r-mythic); }
    .frx-ms-label { font-weight: normal; color: var(--frx-muted); } /* masteryHtml(): grey "Mastery" before the badge */
    /* frx-link (gameLink, placeLink, itemLink ...): a link to a game page, underlined like the game's links, in the
       Toolkit's indigo link colour and normal weight (bold is kept for what matters, like a quest you have open).
       tipHtml(): text with details on hover or a tap (periwinkle, dotted underline). */
    .frx-link { font-weight: normal; color: var(--frx-link) !important; text-decoration: underline; text-underline-offset: 3px; white-space: nowrap; }
    /* buddyArrow(): the small arrow after a name that opens it on buddy.farm; buddyMore(): the page's "More" line. */
    /* buddyArrow(): a small filled violet button after the name, a gap before it, so it never reads as part of the
       name's link (Brad, 2026-11-27, mockup buddy-arrow-colours option 2). */
    .frx-bf { display: inline-block; margin-left: 6px; padding: 0 4px; border: 1px solid var(--frx-tag); border-radius: 5px;
      background: var(--frx-tag); color: var(--frx-surface-2) !important; text-decoration: none !important; font-size: .72em;
      line-height: 1.5; vertical-align: .1em; }
    .frx-bf-name { white-space: nowrap; }
    .frx-bf, .frx-bf i { text-indent: 0; } /* inline-blocks take a hanging indent: the icon slid over the name's end (Item Uses on phones) */
    .frx-more { margin: 14px 15px; }
    /* Home's "NEW POLL (title)": the title cut short with "…" when long (whole in the tooltip), never smaller text;
       on a phone just "NEW POLL" (pollNotice). */
    .frx-poll-title { display: inline-block; max-width: min(36vw, 360px); overflow: hidden; text-overflow: ellipsis;
      white-space: nowrap; vertical-align: bottom; }
    @media (max-width: ${PHONE_W}px) { .frx-poll-more { display: none; } }
    .frx-tip { color: var(--frx-tip); text-decoration: underline dotted; text-underline-offset: 3px; cursor: help; white-space: nowrap; }
    /* chipColumns(): a line's chips, in columns over the row's empty space (top to bottom, then the next column; each
       column as wide as its widest chip). */
    li.frx-row-hidden { display: none !important; } /* hideRowsBy */
    .frx-shop-info, .frx-shop-use { line-height: 1.6; } /* markShopRow */
    /* eventMark: the game's leaf and when it goes. */
    .frx-event { white-space: nowrap; font-size: var(--frx-size-note); font-weight: normal; color: var(--frx-good); }
    .frx-event img { width: 14px !important; height: 14px !important; margin: 0 !important; vertical-align: -2px; border: 0; }
    .frx-event-at { margin-left: 6px; }
    .frx-has-cols { position: relative; }
    .frx-chipcols { position: absolute; display: grid; grid-auto-flow: column; grid-auto-columns: max-content; gap: ${CHIPCOLS_GAP}px 10px;
      width: max-content; justify-items: start; line-height: normal; }
    .frx-chipcols > .frx-chip { margin: 0; }
    .frx-chipcols > [hidden] { display: none; } /* past "+ N more" */
    /* ---- Tighter pages (tightPage; to-do 37a, Brad 2026-12-12: "1-3 pixels on each module can add up"; "it can be
       variable, it can be more, we can skip certain areas") so a long count card fits on screen. One rule set per
       page, here; a feature only says when. A phone keeps every row and button at least 44px for a finger. ---- */
    /* A mine (option Mining "tight"; Brad, 2026-12-08: "not a big squeeze"): the gap under Current Floor / Items Left
       15 -> 8px, the grid's space above and below 20 -> 12px (the game's inline style), the empty lines at the bottom
       14 -> 4px apart. */
    body.frx-tight-mining .page[data-page="mining"] #mpb + .row { margin-bottom: 8px !important; }
    body.frx-tight-mining .page[data-page="mining"] #mineBG { padding-top: 12px !important; padding-bottom: 12px !important; }
    body.frx-tight-mining .page[data-page="mining"] .page-content > .content-block > p { margin: 4px 0; }
    /* On a phone, slim lines (Brad, 2026-12-09, mockup research/mockups/mine-phone.html, option B), so the Toolkit's
       "Things found here" card shows without scrolling: the four numbers on two short lines each side of a smaller
       picture, the tool buttons on one line each (still 44px tall). The grid and the links keep their size; every
       number, link and button stays and does the same. (The game's inline styles need !important.) */
    @media (max-width: ${PHONE_W}px) {
      body.frx-tight-mining .page[data-page="mining"] :is(#mining-summary-left, #mining-summary-right) {
        padding-top: 4px !important; transform: none !important; line-height: 1.25; }
      body.frx-tight-mining .page[data-page="mining"] :is(#mining-summary-left, #mining-summary-right) br { display: none; }
      body.frx-tight-mining .page[data-page="mining"] :is(#mining-summary-left, #mining-summary-right) strong > span { font-size: 15px !important; }
      body.frx-tight-mining .page[data-page="mining"] :is(#mining-summary-left, #mining-summary-right) strong { margin-right: 3px; }
      body.frx-tight-mining .page[data-page="mining"] #mining-summary-left > a { display: block !important; margin-top: 2px !important; white-space: nowrap; }
      body.frx-tight-mining .page[data-page="mining"] #mining-summary-right > strong ~ strong::before { content: ''; display: block; margin-top: 2px; }
      body.frx-tight-mining .page[data-page="mining"] #mcon { height: 50px !important; overflow: hidden; }
      body.frx-tight-mining .page[data-page="mining"] #mcon img { width: auto !important; max-width: 70px; max-height: 46px; margin-top: 0 !important; }
      body.frx-tight-mining .page[data-page="mining"] .buttons-row:has(#pickaxes) > .button {
        min-height: 44px !important; padding: 5px 2px !important; line-height: 16px !important;
        display: flex !important; align-items: center; justify-content: center; flex-wrap: wrap;
        white-space: normal; text-overflow: clip; } /* never cut off ("3,373 L…"): a second line instead */
      body.frx-tight-mining .page[data-page="mining"] .buttons-row:has(#pickaxes) > .button br { display: none; }
      body.frx-tight-mining .page[data-page="mining"] .buttons-row:has(#pickaxes) > .button strong { margin: 0 3px 0 2px; }
    }
    /* An exploring spot (option Place Counts "tight"; 2026-12-17): wider than a phone, the Eat and Drink rows lose
       their extra padding and the 44px floor a finger needs (a mouse doesn't): 50px -> about 40 each (the game fixes
       their height inline, so it's overridden). Continue, pressed over and over, keeps its full size. On a phone every
       row keeps its height. The Toolkit card's title sits closer: 16/10 -> 8/6px. */
    @media (min-width: ${PHONE_W + 1}px) {
      body.frx-tight-area .page[data-page="area"] .page-content > .content-block > .card .item-content:not(.explorebtn) { min-height: 0; }
      body.frx-tight-area .page[data-page="area"] .page-content > .content-block > .card .item-content:not(.explorebtn) .item-inner {
        min-height: 0; height: auto !important; padding-top: 3px; padding-bottom: 2px; }
    }
    body.frx-tight-area .page[data-page="area"] .frx-pc > .frx-ic-title { margin-top: 8px; margin-bottom: 6px; }
    @media (max-width: ${PHONE_W}px) {
      /* The phone fallback (core: fitToScreen): nothing the Toolkit adds is wider than the screen. */
      [class*="frx-"] { max-width: 100%; }
      .frx-fit, .frx-fit [class*="frx-"], .frx-fit-host { white-space: normal !important; }
      .frx-fit { overflow-wrap: anywhere; }
    }
    /* The Toolkit's own tooltip (core: hover tooltips), drawn in the page so it grows with the page's zoom. Above
       the Toolkit's other floating boxes (the Food list is 100000), or it would show behind them. */
    /* Drop-down lists with columns (lineUpOptions): the fixed-width font for browsers that draw the open list in the
       page's font; Firefox's columns are padded in its own font instead. The hidden ruler measures that font. */
    select.frx-list-cols, select.frx-list-cols option { font-family: ui-monospace, Consolas, Menlo, monospace; }
    .frx-list-ruler { position: absolute; left: -9999px; top: 0; visibility: hidden; white-space: pre; pointer-events: none; }
    .frx-pop { position: fixed; z-index: 100001; max-width: min(420px, calc(100vw - 16px)); padding: 6px 9px;
      border: 1px solid var(--frx-border); border-radius: 6px; background: var(--frx-surface-2); color: var(--frx-text);
      box-shadow: 0 2px 8px var(--frx-shadow); font-size: var(--frx-size-note); font-weight: normal; line-height: 1.45; text-align: left;
      white-space: pre-line; pointer-events: none; }
    .frx-info { margin-left: 5px; color: var(--frx-link) !important; font-weight: normal; text-decoration: none; cursor: pointer; }
    .frx-info-full { display: none; margin-top: 4px; padding: 3px 0 3px 7px; border-left: 2px solid var(--frx-tag);
      font-size: var(--frx-size-note); font-weight: normal; line-height: 1.45; color: var(--frx-text); text-align: left; white-space: normal; }
    .frx-info-full > div + div { margin-top: 3px; }
    .frx-info-host.is-open .frx-info-full { display: block; }
    .frx-tk-open .item-title i { color: var(--frx-tag); } /* the Toolkit's own: its violet */
    .frx-tk-count { font-size: var(--frx-size-body); }
    /* The FarmRPG Toolkit settings page (Brad, 2026-12-06, mockup settings-categories.html): a short intro, the
       Reminders section, then the categories, each with one game-style row per feature (its name, its summary, its
       switch) and its options folded under it (core's folding: folded until you open them, remembered). */
    .content-block.frx-tk-intro { margin: 0; padding: 14px 15px 8px; font-size: var(--frx-size-body); color: var(--frx-text); }
    .frx-tk-help { margin: 6px 0 8px; padding-left: 18px; }
    .frx-tk-help li { margin: 2px 0; }
    .frx-tk-all { cursor: pointer; padding: 2px 10px; text-decoration: none; }
    .frx-tk-all i { color: var(--frx-tag); }
    .frx-tk-list { margin: 8px 0 20px; }
    .frx-tk-list .list-block { margin: 0; } /* the row only: the options box stays out of the game's list styling */
    .frx-tk-list ul { background: transparent; }
    /* The search box beside "Open all". */
    .frx-tk-tools { display: flex; align-items: center; gap: 8px; }
    .frx-tk-find { flex: 1; min-width: 0; height: 28px; padding: 0 8px; box-sizing: border-box; font-size: var(--frx-size-body); color: var(--frx-text);
      background: var(--frx-surface-2); border: 1px solid var(--frx-border); border-radius: 6px; }
    .frx-tk-miss { display: none !important; }
    .frx-tk-finding .frx-tk-cat > .frx-tk-catbody { display: block !important; } /* open while you search */
    .frx-tk-finding .frx-tk-feat:not(.is-folded) > .frx-tk-opts { display: block !important; }
    /* A category: its icon and name, how many of its features are on; its features inside, set in a little. */
    .frx-tk-cat { border-top: 1px solid var(--frx-border); }
    .frx-tk-cathead { display: flex; align-items: center; gap: 6px; padding: 11px 15px; font-size: var(--frx-size-name); font-weight: bold;
      color: var(--frx-strong); background: var(--frx-surface); }
    .frx-tk-cathead i { color: var(--frx-tag); }
    .frx-tk-catn { margin-left: auto; font-size: var(--frx-size-note); font-weight: normal; color: var(--frx-text); }
    .frx-tk-catbody { padding-left: 12px; }
    .frx-tk-feat { border-top: 1px solid var(--frx-border-soft); }
    /* A feature is one line: its name, its summary after it on a wide screen (a phone has no room), its switch. */
    .frx-tk-name { cursor: pointer; }
    .frx-tk-title { font-size: var(--frx-size-name); }
    .frx-tk-sum { margin-left: 10px; font-size: var(--frx-size-note); color: var(--frx-text); }
    .frx-tk-dot { display: none; width: 6px; height: 6px; margin-left: 6px; border-radius: 50%; background: var(--frx-tag); vertical-align: middle; }
    .frx-tk-dot.is-on { display: inline-block; }
    .frx-tk-what { margin: 4px 0 2px; }
    /* A reminder's row: its name with its feature under it, then how it's given (and its time). */
    .frx-tk-rem { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 4px 10px; padding: 7px 15px 7px 3px;
      border-top: 1px solid var(--frx-border-soft); font-size: var(--frx-size-body); color: var(--frx-text); }
    .frx-tk-rem.is-off { opacity: .5; }
    .frx-tk-remname { flex: 1 1 120px; } /* on a phone the menu stays beside the name; only a row with a time wraps */
    .frx-tk-remname .frx-tk-sum { display: block; margin: 1px 0 0; }
    .frx-tk-remhow { flex: none; margin-left: auto; }
    .frx-tk-remhow select { margin-left: 0; }
    @media (max-width: ${PHONE_W}px) { .frx-tk-name .frx-tk-sum { display: none; } }
    .frx-tk-feat .item-after { flex: none; margin-left: 10px; }
    .frx-tk-opts { margin: 0 15px 12px; padding: 4px 12px 10px; border: 1px solid var(--frx-border); border-radius: 8px;
      background: var(--frx-surface); font-size: var(--frx-size-body); color: var(--frx-text); }
    .frx-tk-more { display: inline-block; margin-top: 8px; font-size: var(--frx-size-note); }
    /* A feature that's switched off: its parts are greyed out (still changeable). */
    .frx-tk-feat:has(.label-switch input:not(:checked)) .frx-tk-opts .frx-setting-extra { opacity: .5; }
    .frx-setting-extra { margin: 8px 0 0; padding-top: 8px; border-top: 1px solid var(--frx-border-soft); font-size: var(--frx-size-body); }
    .frx-setting-extra label { display: block; margin: 4px 0; }
    .frx-opt-group { margin: 8px 0 2px; font-weight: bold; color: var(--frx-text); }
    .frx-opt-needs { color: var(--frx-muted); }
    .frx-options label.is-off { opacity: .55; }
    .frx-opt-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); column-gap: 10px; }
    .frx-opt-grid label { margin: 2px 0; }
    .frx-opt-pick select, .frx-opt-pick input[type="time"] { margin-left: 6px; max-width: 100%; padding: 2px 4px; font-size: var(--frx-size-body); color: var(--frx-text);
      background: var(--frx-surface-2); border: 1px solid var(--frx-border); border-radius: 6px; }
    .frx-setting-extra label { cursor: pointer; }
    .frx-setting-extra input[type="checkbox"] { margin-right: 6px; }
    /* An option's text that wraps lines up with its own first line, not under its checkbox. */
    .frx-setting-extra label:has(> input[type="checkbox"]) { padding-left: 1.6em; text-indent: -1.6em; }
    .frx-setting-extra label > input[type="checkbox"] { width: 1.1em; height: 1.1em; margin: 0 .5em 0 0; vertical-align: -.15em; }
    .frx-setting-extra label > * { text-indent: 0; }
    /* The fold arrow of a feature's row, at its name's size (it's the only sign the row opens). */
    .frx-tk-name[data-frx-fold]::before { font-size: var(--frx-size-name); }
    @media (max-width: ${PHONE_W}px) {
      .frx-setting-extra label { margin: 9px 0; } /* room for a thumb between two options */
      /* Buttons that act and switches are tall enough to hit. Item chips and the count cards' items keep their own size:
         at 44px each (1.64.27) the Locksmith, the bundles and the count cards were mostly empty boxes on a phone
         (Brad, 2026-12-21, with screenshots). */
      .frx-chip.frx-act, .frx-chip.frx-toggle { min-height: 30px; }
      /* A gear on its own gets a little more room to hit, unseen, inside its own margins sideways: wider, it lay over
         the farm's seed menu beside it. A card's gear (frx-opt-cog) has its own padding for that. */
      .frx-cog:not(.frx-opt-cog)::after { content: ''; position: absolute; inset: -8px -6px; }
    }
  `;
  const FRESH_MS = 1500;
  const SPOT_MS = 2500;
  const leftSpots = new Map(); // page name -> { href, n, top, at }
  const sameLinks = (pc, href) => [...pc.querySelectorAll('a[href]')].filter((x) => x.getAttribute('href') === href);
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    const pc = a && a.closest('.view-main .page .page-content');
    const href = a && a.getAttribute('href');
    if (!pc || !href || href === '#' || href.startsWith('javascript:')) return;
    leftSpots.set(pc.closest('.page').dataset.page, { href, n: sameLinks(pc, href).indexOf(a), top: a.getBoundingClientRect().top, at: Date.now() });
  }, true);
  const rowSpots = new Map(); // page name -> { scroll, rows: [{ id, n, top }], the one to hold first }
  const rowId = (li) => li.dataset.id || (li.querySelector('[data-id]') || { dataset: {} }).dataset.id || '';
  const rowsWithId = (pc, id) => [...new Set([...pc.querySelectorAll(`.list-block [data-id="${CSS.escape(id)}"]`)].map((el) => el.closest('li')))]
    .filter((li) => li && rowId(li) === id).reverse();
  function noteRows(pc, tapped) {
    const page = pc.closest('.page');
    const box = pc.getBoundingClientRect();
    const rows = [];
    const all = pc.querySelectorAll('.list-block li:not(.frx-row-hidden):not(.frx-ls-hidden)');
    let lo = 0;
    let hi = all.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      let k = mid;
      let r = all[k].getBoundingClientRect();
      while (!r.height && k + 1 < hi) { k += 1; r = all[k].getBoundingClientRect(); } // folded away: the next one that shows
      if (!r.height || r.top >= box.top) hi = mid; else lo = k + 1; // (none left that shows: look before it)
    }
    for (let i = Math.max(0, lo - 2); i < all.length; i++) {
      const li = all[i];
      const r = li.getBoundingClientRect();
      if (r.height && r.top >= box.bottom) break;
      const id = r.height && r.bottom > box.top ? rowId(li) : '';
      if (id) rows.push({ id, n: rowsWithId(pc, id).indexOf(li), top: r.top, tapped: li === tapped });
    }
    const at = rows.findIndex((r) => r.tapped);
    rowSpots.set(page.dataset.page, { scroll: pc.scrollTop, rows: at < 0 ? rows : [...rows.slice(0, at + 1).reverse(), ...rows.slice(at + 1)] });
  }
  document.addEventListener('click', (e) => {
    const pc = e.target.closest && e.target.closest('.view-main .page .page-content');
    if (pc) noteRows(pc, e.target.closest('li'));
  }, true);
  let noteTimer = 0;
  document.addEventListener('scroll', (e) => {
    const pc = e.target;
    if (!pc.matches || !pc.matches('.view-main .page .page-content')) return;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => { if (pc.isConnected) noteRows(pc); }, 150);
  }, { capture: true, passive: true });
  function rowsMoved(spot) {
    const moves = spot.rows.filter((r) => r.li && r.li.isConnected && r.li.offsetHeight).map((r) => r.li.getBoundingClientRect().top - r.top + spot.off);
    if (!moves.length) return 0;
    const mid = [...moves].sort((a, b) => a - b)[Math.floor(moves.length / 2)];
    return moves.find((m) => Math.abs(m - mid) < innerHeight / 2);
  }
  function holdSpot(page, pc) {
    page.frxSpot = 'none';
    let spot = leftSpots.get(page.dataset.page);
    leftSpots.delete(page.dataset.page);
    if (!spot || Date.now() - spot.at > 30 * 60000) {
      const to = window.currentScroll > 0 ? window.currentScroll : pc.scrollTop;
      spot = rowSpots.get(page.dataset.page);
      if (!spot || !(to > 0) || !spot.rows.length || Math.abs(to - spot.scroll) > innerHeight) return; // (not the page's own height: asking for it lays the page out)
      spot = { off: to - spot.scroll, rows: spot.rows.map((r) => ({ ...r, li: rowsWithId(pc, r.id)[r.n] })) };
    }
    page.frxSpot = 'on';
    const until = Date.now() + SPOT_MS;
    const stop = () => { page.frxSpot = 'done'; };
    ['wheel', 'touchstart', 'mousedown', 'keydown'].forEach((t) => pc.addEventListener(t, stop, { once: true, passive: true }));
    page.frxSpotPut = () => {
      if (page.frxSpot !== 'on' || !(pc.scrollTop > 0)) return;
      const a = spot.href ? sameLinks(pc, spot.href)[spot.n] : null;
      const moved = spot.rows ? rowsMoved(spot) : a ? a.getBoundingClientRect().top - spot.top : 0;
      if (Math.abs(moved) < 1) return;
      const from = pc.scrollTop;
      pc.scrollTop += moved;
      if (Math.abs(pc.scrollTop - from) < 1) return; // the end of the page: it can't go further
      logPush('debug.scroll', { at: Date.now(), page: page.dataset.page, moved: Math.round(moved), anchor: spot.href ? `back: ${spot.href}` : 'redrawn by the game; the row you were on put back' }, 10);
    };
    const step = () => {
      if (page.frxSpot !== 'on' || !pc.isConnected) return;
      if (Date.now() > until) { stop(); return; }
      page.frxSpotPut();
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function keepScroll(run) {
    const page = [...document.querySelectorAll('.view-main .page')]
      .filter((p) => !p.classList.contains('page-on-left') && !p.classList.contains('page-on-right')).pop();
    const pc = page && page.querySelector('.page-content');
    if (pc && !page.frxBorn) page.frxBorn = Date.now();
    if (pc && !page.frxSpot) holdSpot(page, pc);
    if (pc && !page.frxPassed && window.currentScroll > 0) {
      page.frxPassed = true;
      ACTIVITY.settled += 1;
      run();
      return;
    }
    const back = pc && (window.currentScroll > 0 || pc.scrollTop > 0); // the game is putting you back somewhere
    if (pc && (!page.frxPassed || (back && page.frxSpot !== 'done' && Date.now() - page.frxBorn < FRESH_MS))) {
      page.frxPassed = true;
      const restored = back;
      const height = pc.scrollHeight;
      const keep = pc.scrollTop; // the game's number
      pc.style.overflowAnchor = 'none';
      try { run(); } finally {
        void pc.offsetHeight; // lay out now, while anchoring is off
        pc.style.overflowAnchor = '';
        if (restored) {
          const held = () => page.frxSpot === 'none';
          if (held() && pc.scrollTop !== keep) pc.scrollTop = keep;
          if (page.frxSpot === 'on') page.frxSpotPut();
          requestAnimationFrame(() => { if (held() && Math.abs(pc.scrollTop - keep) >= 1 && Date.now() - page.frxBorn < FRESH_MS) pc.scrollTop = keep; });
          ACTIVITY.settled += 1;
          logPush('debug.scroll', { at: Date.now(), page: page.dataset.page, moved: Math.round(pc.scrollHeight - height),
            anchor: 'redrawn by the game; additions settled', settle: true }, 10);
        }
      }
      return;
    }
    let anchor = null;
    let before = 0;
    if (pc && pc.scrollTop > 0) {
      const r = pc.getBoundingClientRect();
      const top = r.top + 4;
      anchor = [...pc.querySelectorAll('li, .card, .content-block-title, .content-block')].find((el) => {
        if (el.closest('[class*="frx-"]')) return false;
        const b = el.getBoundingClientRect();
        return b.height > 0 && b.top >= top;
      }) || null;
      if (anchor) before = anchor.getBoundingClientRect().top;
    }
    try { run(); } finally {
      if (anchor && anchor.isConnected) {
        const moved = anchor.getBoundingClientRect().top - before;
        if (Math.abs(moved) >= 1) {
          pc.scrollTop += moved;
          logPush('debug.scroll', { at: Date.now(), page: page.dataset.page, moved: Math.round(moved),
            anchor: (anchor.textContent || '').trim().slice(0, 30) }, 10);
        }
      }
    }
  }
  function fixScrollLinks(page) {
    for (const a of page.querySelectorAll('a[onclick*="scrollTop"]')) {
      if (a.frxScroll) continue;
      const target = ((a.getAttribute('onclick') || '').match(/\$\(\s*['"]#([\w-]+)['"]\s*\)/) || [])[1];
      if (!target) continue;
      a.frxScroll = true;
      a.onclick = (e) => {
        e.preventDefault();
        const name = a.textContent.trim();
        const row = [...page.querySelectorAll('li')].find((li) => {
          const s = li.querySelector('.item-title strong');
          return s && s.textContent.replace(/\s*\([\d,]+\)\s*$/, '').trim() === name;
        }) || page.querySelector(`#${CSS.escape(target)}`);
        const pc = page.querySelector('.page-content');
        if (!row || !pc) return false;
        const top = pc.getBoundingClientRect().top + (parseFloat(getComputedStyle(pc).paddingTop) || 0);
        const to = Math.max(0, pc.scrollTop + row.getBoundingClientRect().top - top - 6);
        if (window.jQuery) window.jQuery(pc).stop().animate({ scrollTop: to }, 1000); else pc.scrollTop = to;
        return false;
      };
    }
  }
  const foldedKeys = () => store.get('folded', []);
  const openedKeys = () => store.get('unfolded', []);
  function isFolded(key, startFolded) {
    if (foldedKeys().includes(key)) return true;
    if (openedKeys().includes(key)) return false;
    return !!startFolded;
  }
  function setFold(key, fold) {
    store.set('folded', fold ? [...new Set([...foldedKeys(), key])] : foldedKeys().filter((k) => k !== key));
    store.set('unfolded', fold ? openedKeys().filter((k) => k !== key) : [...new Set([...openedKeys(), key])]);
  }
  const boxFolded = (b) => (b.dataset.frxFoldStart !== undefined ? b.classList.contains('is-folded') : isFolded(b.dataset.frxFoldBox, b.dataset.frxFoldClosed !== undefined || (b.dataset.frxFoldPhone !== undefined && isPhone())));
  function applyFolds(root = document) {
    const boxes = [...(root.matches && root.matches('[data-frx-fold-box]') ? [root] : []), ...root.querySelectorAll('[data-frx-fold-box]')];
    boxes.forEach((b) => {
      if (b.dataset.frxFoldStart === undefined) b.classList.toggle('is-folded', boxFolded(b));
      else if (!b.frxFoldStarted) { b.frxFoldStarted = true; b.classList.toggle('is-folded', b.dataset.frxFoldStart === 'folded'); }
    });
  }
  function foldGameList(list, key, text, keep = '') {
    const ul = list && list.querySelector(':scope > ul');
    if (!ul) return;
    list.dataset.frxFoldBox = key;
    if (list.dataset.frxFoldClosed === undefined) list.dataset.frxFoldClosed = '';
    list.classList.add('frx-gl-fold');
    const rows = [...ul.children].filter((li) => li.tagName === 'LI' && !li.classList.contains('frx-gl-toggle'));
    rows.forEach((li) => li.classList.toggle('frx-gl-keep', !!keep && li.matches(keep)));
    let toggle = ul.querySelector(':scope > li.frx-gl-toggle');
    if (!toggle) {
      toggle = document.createElement('li');
      toggle.className = 'frx-gl-toggle';
      toggle.dataset.frxFold = key;
      toggle.innerHTML = '<div class="item-content"><div class="item-inner"><div class="item-title"></div><div class="item-after"><i class="fa-solid fa-chevron-down"></i></div></div></div>';
      const first = rows.find((li) => !li.classList.contains('frx-gl-keep'));
      ul.insertBefore(toggle, first || null);
    }
    setHtml(toggle.querySelector('.item-title'), `${TAG} <span class="frx-gl-shut">${esc(text)}${SEP}Show the list</span><span class="frx-gl-open">Hide the list</span>`);
    applyFolds(list.parentElement); // (applyFolds looks inside what it's given, so from the list's parent)
  }
  function foldAllIn(prefix, fold) {
    const keys = new Set([...document.querySelectorAll('[data-frx-fold-box]')].map((b) => b.dataset.frxFoldBox).filter((k) => k.startsWith(prefix)));
    keys.forEach((k) => setFold(k, fold));
    keepScroll(() => applyFolds());
  }
  function unfoldAll(prefix) {
    store.set('folded', foldedKeys().filter((k) => !k.startsWith(prefix)));
    applyFolds();
  }
  const noHover = () => matchMedia('(hover: none), (pointer: coarse)').matches;
  const TAPPABLE = 'a[href], button, input, select, textarea, label, [onclick], .button, [data-frx-fold], .frx-act, .frx-toggle, .frx-info';
  const inTappable = (t) => !!t.closest(TAPPABLE);
  const ownTip = (t) => t.matches('[class*="frx-"]') || !!t.querySelector(':scope > [class*="frx-"]') || !!t.closest('.frx-menu, .frx-dbg');
  function tipTarget(el) {
    const t = el && el.closest && el.closest('[title]');
    return t && t.getAttribute('title') && ownTip(t) ? t : null;
  }
  let bubble = null;
  let bubbleFor = null;
  function hideBubble() {
    if (bubble) bubble.remove();
    bubble = null;
    bubbleFor = null;
  }
  function showBubble(t) {
    hideBubble();
    bubble = document.createElement('div');
    bubble.className = 'frx-bubble';
    bubble.textContent = t.getAttribute('title');
    document.body.append(bubble);
    bubbleFor = t;
    const r = t.getBoundingClientRect();
    const b = bubble.getBoundingClientRect();
    const left = leftInWindow(r.left + r.width / 2 - b.width / 2, b.width);
    const top = r.bottom + 6 + b.height <= innerHeight - 8 ? r.bottom + 6 : Math.max(8, r.top - 6 - b.height);
    bubble.style.left = `${Math.round(left)}px`;
    bubble.style.top = `${Math.round(top)}px`;
  }
  function watchTouchTips() {
    let held = 0; // when a hold showed a tooltip: the lift and click that end it do nothing
    window.addEventListener('touchstart', (e) => {
      if (bubble && !bubble.contains(e.target)) hideBubble();
    }, { capture: true, passive: true });
    window.addEventListener('contextmenu', (e) => {
      const t = tipTarget(e.target);
      if (!t || !noHover()) return;
      e.preventDefault();
      held = Date.now();
      showBubble(t);
    }, true);
    window.addEventListener('touchend', (e) => {
      if (Date.now() - held < 1500) { e.preventDefault(); e.stopPropagation(); }
    }, { capture: true, passive: false });
    window.addEventListener('click', (e) => {
      if (Date.now() - held < 1500) { held = 0; e.preventDefault(); e.stopPropagation(); return; }
      if (!noHover()) return;
      const t = tipTarget(e.target);
      if (t && !inTappable(t)) {
        e.preventDefault();
        e.stopPropagation();
        if (bubbleFor === t) hideBubble(); else showBubble(t);
      }
    }, true);
    window.addEventListener('scroll', (e) => { if (bubble && e.target !== bubble) hideBubble(); }, true);
    window.addEventListener('hashchange', hideBubble);
  }
  function samePage(href, page) {
    const u = new URL(href, location.origin);
    if (u.origin !== location.origin || u.pathname.replace(/^\//, '') !== `${page.dataset.page}.php`) return false;
    const q = pageQuery(page);
    return [...u.searchParams].every(([k, v]) => String(q[k]) === v);
  }
  function unlinkHere(page) {
    for (const a of page.querySelectorAll('a.frx-link[href]')) {
      if (!samePage(a.getAttribute('href'), page)) continue;
      const span = document.createElement('span');
      if (a.title) span.title = a.title;
      span.innerHTML = a.innerHTML;
      a.replaceWith(span);
    }
  }
  let tipPage = null;
  function tipPageChanged() {
    const now = document.querySelector('.view-main .page-on-center');
    if (now !== tipPage) { tipPage = now; hideBubble(); hidePop(); }
  }
  function start() {
    try { ['meals.hidden', 'settings.open', 'settings.jump', 'panel.open'].forEach((k) => localStorage.removeItem(`frx.${k}`)); } catch { /* storage blocked */ }
    try { ['fg-perks', 'fg-totd'].forEach((k) => localStorage.removeItem(k)); } catch { /* storage blocked */ }
    const oldFolds = store.get('friendship.folded', null);
    if (Array.isArray(oldFolds)) {
      store.set('folded', [...new Set([...foldedKeys(), ...oldFolds.map((k) => `friendship.${k}`)])]);
      try { localStorage.removeItem('frx.friendship.folded'); } catch { /* storage blocked */ }
    }
    document.addEventListener('click', (e) => {
      if (!(e.target.closest && e.target.closest('.frx-tk-open'))) return;
      e.preventDefault();
      openToolkit();
    }, true);
    window.addEventListener('click', (e) => {
      const btn = e.target.closest && e.target.closest('.frx-info');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      const host = btn.closest('.frx-info-host');
      if (host) keepScroll(() => host.classList.toggle('is-open'));
    }, true);
    window.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('a[data-frx-story-want]');
      const want = a ? Number(a.dataset.frxStoryWant) : 0;
      if (want) storyWant = { story: hrefId(a), item: want, at: Date.now() };
    }, true);
    window.addEventListener('click', (e) => {
      const chip = e.target.closest && e.target.closest('[data-frx-pw]');
      if (!chip) return;
      e.preventDefault();
      e.stopPropagation();
      fillPassword(chip.dataset.frxPw);
    }, true);
    window.addEventListener('click', (e) => {
      const label = e.target.closest && e.target.closest('[data-frx-fold]');
      if (!label || (e.target.closest('a[href]') && e.target.closest('a[href]') !== label)) return;
      e.preventDefault();
      e.stopPropagation();
      const key = label.dataset.frxFold;
      const box = label.closest(`[data-frx-fold-box="${CSS.escape(key)}"]`) || document.querySelector(`[data-frx-fold-box="${CSS.escape(key)}"]`);
      if (box && box.dataset.frxFoldStart !== undefined) { keepScroll(() => box.classList.toggle('is-folded')); return; }
      setFold(key, !(box ? boxFolded(box) : isFolded(key)));
      keepScroll(() => applyFolds());
    }, true);
    window.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('a.frx-link[target="_blank"], a.frx-bf[target="_blank"]');
      if (!a) return;
      e.stopPropagation();
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || !isAppWindow()) return;
      e.preventDefault();
      const w = Math.min(1100, screen.availWidth - 40);
      const h = Math.min(900, screen.availHeight - 40);
      window.open(a.href, '_blank', `popup,noopener,width=${w},height=${h}`);
    }, true);
    watchGameResponses();
    watchTouchTips();
    addCss(CORE_CSS + FEATURES.filter(featureOn).map((f) => f.css || '').join('\n'));
    FEATURES.forEach((f) => runFeature(f, 'init'));
    const timed = (name, fn) => {
      const t0 = performance.now();
      try { fn(); } finally {
        const ms = performance.now() - t0;
        const p = PART_MS[name] || (PART_MS[name] = { total: 0, max: 0, page: '' });
        p.total += ms;
        if (ms > p.max) { p.max = ms; const sp = screenPage(); p.page = sp ? sp.dataset.page : ''; }
      }
    };
    const CORE_WATCHES = { settingsPanel, watchHome, watchQuickPanel, checkPerks, watchCounts, watchBack, watchMastery, watchQuests,
      watchQuestsDone, watchQuestDetail, watchPasswordLog, watchPasswordFill, watchPlaces, watchFarmBuildings, watchPlaceDrops,
      watchProgress, watchMuseum, watchFarmPlots, watchFarmSettings, watchGamePush, watchKitchen, watchCraftworks, watchPolls, watchTownsfolk, watchTotd, watchMailbox, watchCamp, watchChat, watchPickaxePages, watchNewThings, watchEventPosts, watchEventItems };
    let observer = null;
    const scan = () => {
      const t = performance.now();
      keepScroll(() => {
        for (const [name, fn] of Object.entries(CORE_WATCHES)) timed(`core ${name}`, fn);
        timed('core page notes', () => document.querySelectorAll(`.page[data-page]${AWAY}`).forEach((p) => {
          if (sameAsLast(p, 'notes', `${pageTitle(p)}|${pageShown(p)}`)) return;
          noteShopStock(p); // what shops sell, and their prices
          noteListCounts(p); // your counts from the game's pick lists
          fixScrollLinks(p); // the game's "go to this item" links land on it
        }));
        scanning = true;
        const turn = (f) => (f.arranges ? 0 : f.measures ? 2 : 1);
        const inTurn = [...FEATURES].sort((a, b) => turn(a) - turn(b)); // (stable: else in their own order)
        try { inTurn.forEach((f) => timed(f.name, () => runFeature(f, 'scan'))); } finally { scanning = false; }
        timed('core unlinkHere', () => document.querySelectorAll(`.page[data-page]${AWAY}`).forEach(unlinkHere)); // after the features drew their links
      });
      tipPageChanged(); // a tooltip box closes when the page changes
      queueFit(); // core's phone fallback, once the page has settled
      if (observer) observer.takeRecords();
      const ms = performance.now() - t;
      ACTIVITY.scans += 1;
      ACTIVITY.scanMs += ms;
      if (ms > ACTIVITY.slowest) {
        ACTIVITY.slowest = ms;
        const p = screenPage();
        ACTIVITY.slowestPage = p ? p.dataset.page : '';
      }
    };
    let queued = false;
    observer = new MutationObserver((all) => {
      const records = all.filter((r) => !(r.target.closest && r.target.closest('#desktopchatpanel, #mobilechatpanel, [id^="chatzone"]')));
      if (!records.length) return;
      for (const p of new Set(records.map((r) => r.target.closest && r.target.closest('.page')))) if (p) p.frxTouch = (p.frxTouch || 0) + 1;
      const drawn = records.some((r) => [...r.addedNodes].some((n) => n.nodeType === 1 && n.classList.contains('page')));
      if (drawn) { scan(); return; }
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; scan(); });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    checkEffects(); // meals already running: starts the 10 s look (onTick) that notices them running out
    scan();
  }
  const MEALS = {
    634: { short: '+10% item mastery count' },
    635: { short: '+10% Exploring XP' },
    643: { short: '+2-6 fish per manual catch', vague: true },
    644: { short: '+10% items from Lemonade and APs', vague: true },
    645: { short: 'Nets catch 10% more fish', vague: true },
    646: { short: '10% more Silver at the Farmers Market' },
    647: { short: '10% more Friendship XP' },
    654: { short: 'Apple Cider uses 20% less stamina' },
    657: { short: '3x crops when harvesting' },
    661: { short: 'Crops of 5 min or less grow instantly' },
    699: { short: '3x crops when harvesting' },
    716: { short: '3x crops when harvesting' },
    755: { short: 'Sawmill makes 20% extra every 10 min' },
    756: { short: '50% more items from Pets' },
    778: { short: '5x APs per explore click' },
    781: { short: '5x Cider per explore click' },
    830: { short: 'Raises your Stamina Cap for good', vague: true },
    862: { short: 'Harvests always give Crop Drops', vague: true },
    1107: { short: 'Accept Exchange Center offers again', vague: true },
    1157: { short: 'Next chat message in holiday colours', vague: true },
    1203: { short: 'APs give 50% more items', vague: true, actions: true },
    1269: { short: '20x cooking XP', vague: true, actions: true },
    1304: { short: 'Hide drops in every exploring zone', vague: true, actions: true },
    1496: { short: 'Better Wheel of Borgen rewards', vague: true, actions: true },
  };
  for (const [id, m] of Object.entries(MEALS)) {
    const [full, lasts] = MEAL_TEXT[id] || [[''], ''];
    Object.assign(m, { full, effect: full[0], lasts, library: LIBRARY[id] || 'Meals' });
  }
  const mealAdds = (m) => (m.actions && /\d/.test(m.lasts) ? toCount(m.lasts.match(/[\d,]+/)[0]) : 0);
  const mealShort = (m) => `${m.short || m.effect}${m.lasts ? ` (lasts ${m.lasts}${mealAdds(m) ? `; each one eaten adds ${num(mealAdds(m))} more` : ''})` : ''}`;
  const MEAL = {
    breakfastBoost: 661, // crops of 5 minutes or less grow instantly (crop grow times)
    overTheMoon: 647, // more Friendship XP (gift XP)
    perTry: [644, 1203, 645], // more items per AP, or fish per Large Net (drop odds)
    stew: 634, // Mushroom Stew: more mastery (optional on the Food list)
    sawmill: 755, // boosts the sawmill (the Food list's sawmill line)
  };
  const STEW = { ids: [MEAL.stew], optional: true };
  const COOKIE_IDS = Object.keys(MEALS).map(Number).filter((id) => /\b3x crops\b/i.test(MEALS[id].effect));
  const orList = (a) => andList(a, 'or'); // core
  const PAGE_MEALS = {
    mailbox: [{ ids: [MEAL.overTheMoon], when: (page) => !!page.querySelector('#npc_level') }], // townsfolk mailboxes only
    xfarm: [{ ids: COOKIE_IDS, label: orList(COOKIE_IDS.map(itemName)) }, { ids: [MEAL.breakfastBoost] }, STEW],
    fishing: [{ ids: [643] }, { ids: [645] }, STEW],
    workshop: [STEW],
    area: [{ ids: [635] }, { ids: [644] }, { ids: [1203] }, { ids: [654] }, { ids: [781] }, { ids: [778] }],
    pets: [{ ids: [756] }],
    sawmill: [{ ids: [755] }],
    market: [{ ids: [646] }],
    kitchen: [{ ids: [1269] }],
  };
  const MEAL_KINDS = { allpetitems: 'pets' };
  const mealKind = (page) => MEAL_KINDS[page.dataset.page] || page.dataset.page;
  const MEAL_PAGES = [...Object.keys(PAGE_MEALS), ...Object.keys(MEAL_KINDS)];
  const SHOP_OF = { 'Borgen\'s Camp': 'tent', 'Borgen Mercantile': 'bmerc' };
  const GOALS = GOALS_DATA.map((g) => ({ ...g, parts: g.parts.map((p) => ({ ...p })) }));
  for (const g of GOALS) {
    for (const p of g.parts) {
      p.sold = (p.where || []).map((w) => SHOP_OF[w]).find(Boolean);
      p.bucks = !!p.count && item(p.count[0]).name === 'Borgen Buck';
      const only = (p.where || []).length === 1 ? p.where[0].toLowerCase() : '';
      const other = only && GOALS.find((o) => o.place && o !== g && o.place.toLowerCase() === only);
      if (other) p.needs = other.key;
    }
    for (const p of g.parts) {
      const via = p.count && g.parts.find((x) => x.id === p.count[0]);
      if (!p.needs && via && via.needs) p.needs = via.needs;
    }
  }
  const goalByKey = (k) => GOALS.find((g) => g.key === k) || RECIPE_GOALS.find((g) => g.key === k);
  const recipeGoal = (meal) => RECIPE_GOALS.find((g) => g.meal === Number(meal)) || null;
  function friendHtml(p, named = true) {
    const [who, need] = p.friend;
    const now = friendLevelSeen(who);
    if (!need || now === undefined) return '';
    return `<b class="${now >= need ? 'frx-c-good' : ''}">${num(now)} / ${num(need)}</b> friendship level${named ? ` with ${esc(who)}` : ''}`;
  }
  const SHOP_NAMES = { tent: 'Borgen\'s Camp', bmerc: 'Borgen Mercantile', flea: 'the Flea Market' };
  const sameWeek = (t) => Date.now() - t < 7 * 24 * 3600 * 1000;
  const shopFresh = (name, t) => (name === 'tent' ? campWeek(t) === campWeek(Date.now()) : sameWeek(t));
  function goalOf(id) {
    id = Number(id);
    for (const g of GOALS) {
      if (g.item === id) return { goal: g, part: null };
      const part = g.parts.find((p) => p.id === id);
      if (part) return { goal: g, part };
    }
    return null;
  }
  const partHave = (p) => invCount(p.id); // undefined: inventory not seen yet
  const stillNeeded = (test) => !!invState().at && GOALS.some((g) => g.parts.some((p) => test(p) && !((partHave(p) || 0) > 0)));
  dataCheck({
    key: 'tent', feature: 'goals', page: 'tent.php', label: 'Borgen\'s Camp', why: 'this week\'s stock and your Borgen Buck rate, for Swamp Puzzle next steps',
    status: () => {
      if (!campOpen()) {
        const s = shopSells('tent.php');
        const at = Math.max(s ? s.at : 0, bucks ? bucks.at : 0);
        return { state: 'ok', note: `${at ? `Seen ${when(at)} · ` : ''}Open on Wednesdays` };
      }
      if (stillNeeded((p) => p.bucks)) {
        if (!bucks) return { state: 'missing', note: 'Not seen yet' };
        const mega = megaCount();
        if (bucks.mega !== undefined && bucks.mega !== null && mega !== null && mega > bucks.mega) return { state: 'old', note: 'Out of date' };
      }
      const s = shopSells('tent.php'); // core's shop reader
      if (stillNeeded((p) => p.sold === 'tent') && !(s && (s.closed || shopFresh('tent', s.at)))) return s ? { state: 'old', note: 'New stock' } : { state: 'missing', note: 'Not seen yet' };
      const at = Math.max(s ? s.at : 0, bucks ? bucks.at : 0);
      return { state: 'ok', note: at ? `Seen ${when(at)}` : '' };
    },
  });
  const goalDone = (g) => g.parts.filter((p) => (partHave(p) || 0) > 0).length;
  debugInfo(140, 'Unlock goals', () => GOALS.map((g) => `${g.name} ${goalDone(g)} / ${g.parts.length}`).join(', '));
  const goalComplete = (g) => !!(g.place && places[g.place]) || (invState().at && goalDone(g) === g.parts.length);
  const goalCountHtml = (g) => (invState().at && g.parts.length > 1 ? `${num(goalDone(g))} / ${num(g.parts.length)} ${g.key === 'swamp' ? 'pieces' : 'parts'}` : '');
  const linkTo = (name, text = esc(name)) => gameLink(name, '', text);
  const pageLink = (name, text = esc(name)) => `<a class="frx-link" href="${esc(libraryHref(name))}">${text}</a>`;
  const named = (p) => [...(p.where || []).map((w) => [w, linkTo]),
    ...(p.pages || []).map((w) => [w, storyHref(w) && isOn('adventures')
      ? (name, text = esc(name)) => storyItemLink(storyHref(name), p.id, text) : pageLink])];
  function howHtml(p) {
    let html = esc(p.how);
    for (const [w, link] of named(p)) {
      const low = html.toLowerCase();
      const at = link === linkTo ? low.indexOf(esc(w).toLowerCase()) : low.lastIndexOf(esc(w).toLowerCase());
      if (at >= 0) html = html.slice(0, at) + link(w, html.slice(at, at + esc(w).length)) + html.slice(at + esc(w).length);
    }
    return html;
  }
  const extraLinks = (p, withHow) => named(p).filter(([w]) => !withHow || !p.how.toLowerCase().includes(w.toLowerCase()))
    .map(([w, link]) => link(w)).join(', ');
  function questStep(target) {
    const qs = questsState();
    if (!qs.at) return `${gameLink('Help Requests', '', 'Open Help Requests')} once to see where you are`;
    const path = [];
    for (let t = target, guard = 0; t && QUESTS[t] && guard < 200; t = QUESTS[t][2], guard++) path.unshift(t);
    if (!path.length) return '';
    const openTitles = new Map(qs.open.map((q) => [q.title, q.id]));
    for (let i = path.length - 1; i >= 0; i--) {
      if (!openTitles.has(path[i])) continue;
      const left = path.length - 1 - i;
      const link = buddyName(`<a href="quest.php?id=${openTitles.get(path[i])}" class="frx-link">${esc(path[i])}</a>`, 'quest', path[i]);
      return left ? `${link} is open: <b>${left}</b> more quest${left === 1 ? '' : 's'} to ${buddyName(`"${esc(target)}"`, 'quest', target)}` : `${link} is open: this one gives it`;
    }
    const [, giver, , needs] = QUESTS[path[0]];
    const from = `${giver ? ` from ${buddyName(esc(giver), 'townsfolk', giver)}` : ''}${needs ? ` (needs ${esc(needs)})` : ''}`;
    if (path.length === 1) return `${buddyName(`"${esc(path[0])}"`, 'quest', path[0])} isn't open${from ? `: it's${from}` : ''}`;
    return `None of its ${path.length} quests are open. It starts with ${buddyName(`"${esc(path[0])}"`, 'quest', path[0])}${from}`;
  }
  const fullSteps = () => opt('goals', 'steps');
  function partNextHtml(p, depth = 0, withHow = true) {
    if ((partHave(p) || 0) > 0) return '';
    if (!fullSteps()) return extraLinks(p, withHow);
    const bits = [];
    if (p.count) {
      const [id, need, unit] = p.count;
      const have = invCount(id);
      if (have !== undefined) bits.push(`<b class="${have >= need ? 'frx-c-good' : ''}">${num(have)} / ${num(need)}</b> ${esc(unit)}`);
    }
    if (p.bucks) {
      bits.push(bucks
        ? `<b>${bucks.progress !== null ? `${num(bucks.progress)} / ` : 'every '}${num(bucks.rate)}</b> Ancient Coins spent toward the next Buck`
        : `${gameLink('Borgen\'s Camp', '', 'Open Borgen\'s Camp')} once to see your Buck rate`);
    }
    if (p.total) {
      const [key, need, unit] = p.total;
      const n = questsState()[key];
      bits.push(n === null || n === undefined ? `${gameLink('Help Requests', '', 'Open Help Requests')} once to see your count`
        : `<b class="${n >= need ? 'frx-c-good' : ''}">${num(n)} / ${num(need)}</b> ${esc(unit)}`);
    }
    if (p.friend) bits.push(friendHtml(p));
    if (p.quest) bits.push(questStep(p.quest));
    if (p.sold) {
      const s = shopSells(`${p.sold}.php`); // core's shop reader; nothing said while the shop is closed
      if (s && !s.closed && shopFresh(p.sold, s.at)) {
        const at = withHow && p.how.includes(SHOP_NAMES[p.sold].replace(/^the /, '')) ? 'there' : `at ${esc(SHOP_NAMES[p.sold])}`;
        bits.push(s.ids.includes(p.id) ? `<b class="frx-c-good">on sale ${at} now</b>` : `not ${at} this week`);
      }
    }
    bits.push(extraLinks(p, withHow));
    if (p.needs && depth < 3) {
      const g = goalByKey(p.needs);
      if (g && !goalComplete(g)) {
        const first = g.parts.find((x) => !((partHave(x) || 0) > 0));
        const next = first ? partNextHtml(first, depth + 1, false) : '';
        bits.push(`needs ${esc(g.name)} first${next ? `: ${next}` : ''}`);
      }
    }
    return bits.filter(Boolean).join(SEP);
  }
  const goalForPlace = (name) => GOALS.find((g) => g.place === name || (g.opens || '').replace(/^the /i, '') === name) || null;
  function questPos(target) {
    const qs = questsState();
    const path = [];
    for (let t = target, guard = 0; t && QUESTS[t] && guard < 200; t = QUESTS[t][2], guard++) path.unshift(t);
    if (!qs.at || !path.length) return null;
    const open = new Set(qs.open.map((q) => q.title));
    for (let i = path.length - 1; i >= 0; i--) if (open.has(path[i])) return { at: i + 1, of: path.length };
    return { at: 0, of: path.length };
  }
  const havePart = (p) => (partHave(p) || 0) > 0;
  function partKind(p) {
    if (p.needs) return `needs <b>${esc(goalByKey(p.needs).name)}</b>`;
    const where = (p.where || []).join(' ');
    if (p.friend) return 'a townsfolk';
    if (p.total) return 'a Help Request total';
    if (p.quest) return (questPos(p.quest) || { of: 1 }).of > 1 ? 'a questline' : 'a Help Request';
    if (/Schoolhouse/.test(where)) return 'a quiz';
    if (/Exchange Center/.test(where)) return 'a trade';
    if (/Temple of Reward/.test(where)) return 'the Temple';
    if (p.sold || /Camp|Mercantile|Shop|Market/.test(where)) return 'a shop';
    return 'see how';
  }
  function partState(p) {
    if (havePart(p)) return '<span class="frx-c-good">✓ Have</span>';
    const bits = [];
    if (p.count) {
      const [id, need, unit] = p.count;
      const have = invCount(id);
      if (have !== undefined) bits.push(`<b class="${have >= need ? 'frx-c-good' : ''}">${num(have)} / ${num(need)}</b> ${esc(unit.replace(/\s*\(.*$/, ''))}`);
    }
    if (p.total) {
      const [key, need, unit] = p.total;
      const n = questsState()[key];
      if (n !== null && n !== undefined) bits.push(`<b class="${n >= need ? 'frx-c-good' : ''}">${num(n)} / ${num(need)}</b> ${esc(unit)}`);
    }
    if (p.friend) bits.push(friendHtml(p, false) || 'see how');
    if (p.quest) {
      const pos = questPos(p.quest);
      if (pos && pos.at) bits.push(`<span class="frx-c-warn">You're on part ${pos.at} of ${pos.of}</span>`);
      else if (pos) bits.push('<span class="frx-c-muted">Not started</span>');
    }
    if (p.needs) {
      const g = goalByKey(p.needs);
      bits.push(`<span class="frx-c-muted">${esc(g.name)} ${num(goalDone(g))} / ${num(g.parts.length)}</span>`);
    }
    return bits.filter(Boolean).join(SEP) || '<span class="frx-c-muted">Not started</span>';
  }
  function partFold(g, p, i) {
    const key = `unlock.${g.key}.${i}`;
    const nest = p.needs && goalByKey(p.needs);
    const nested = nest && !goalComplete(nest)
      ? `<div class="frx-unlock-nest">${esc(nest.name)} has its own steps: <b>${num(goalDone(nest))} / ${num(nest.parts.length)}</b> done
        <a href="javascript:;" class="frx-chip frx-act frx-unlock-open" data-frx-goal="${esc(nest.key)}" data-frx-from="${esc(g.key)}">How to unlock ${esc(nest.name)}</a></div>` : '';
    const next = partNextHtml(p, nested ? 3 : 0);
    return `<div class="frx-unlock-part${havePart(p) ? ' is-have' : ''}" data-frx-fold-box="${key}" data-frx-fold-start="folded">
      <div class="frx-unlock-head" data-frx-fold="${key}"><span class="frx-unlock-what"><b>${esc(itemName(p.id))}</b> · ${partKind(p)}</span>
        <span class="frx-unlock-state">${partState(p)}</span></div>
      <div class="frx-fold-body frx-unlock-body"><div>${howHtml(p)}</div>${next ? `<div>${next}</div>` : ''}${nested}</div></div>`;
  }
  const goalPlace = (g) => g.place || (g.opens || g.name).replace(/^the /i, '');
  function unlockHtml(g, trail = []) {
    const parts = g.parts.map((p, i) => [p, i]);
    const still = parts.filter(([p]) => !havePart(p));
    const have = parts.filter(([p]) => havePart(p));
    const many = g.parts.length > 1;
    const what = g.item
      ? `needs the <b>${esc(itemName(g.item))}</b>: ${invState().at ? `<b>${num(have.length)} / ${num(g.parts.length)}</b> ${g.key === 'swamp' ? 'pieces' : 'parts'}` : `${num(g.parts.length)} parts`}${g.finish ? ', then a last step' : ''}`
      : `${num(g.parts.length)} step${many ? 's' : ''} · <b>${num(have.length)}</b> done`;
    const crumb = trail.length ? `<div class="frx-unlock-crumb">${trail.map((k) => esc(goalPlace(goalByKey(k)))).join(' › ')} › <b>${esc(goalPlace(g))}</b></div>` : '';
    const fold = (key, label, body) => `<div class="frx-unlock-part" data-frx-fold-box="unlock.${g.key}.${key}" data-frx-fold-start="folded">
      <div class="frx-unlock-head" data-frx-fold="unlock.${g.key}.${key}"><span class="frx-unlock-what"><b>${label}</b></span></div>
      <div class="frx-fold-body frx-unlock-body">${body}</div></div>`;
    const lib = g.item ? libraryLink(g.item) : '';
    return `${crumb}<div class="card frx-card frx-unlock-top">${TAG} <b>${esc(goalPlace(g))}</b> <span class="frx-lead">·</span> ${what}
        <div class="frx-sub">Tap a part to see it. Nothing is shown until you do.</div></div>
      ${still.length ? `<div class="content-block-title">${many ? `Still to get (${still.length})` : 'Steps'}</div>${still.map(([p, i]) => partFold(g, p, i)).join('')}` : ''}
      ${have.length ? `<div class="content-block-title">You have (${have.length})</div>${have.map(([p, i]) => partFold(g, p, i)).join('')}` : ''}
      ${g.finish && g.item ? `<div class="content-block-title">Last step</div>${fold('last', `Make the ${esc(itemName(g.item))}`, `${esc(g.finish)}${g.finishQuest ? ` · ${questStep(g.finishQuest)}` : ''}`)}` : ''}
      <div class="frx-note frx-unlock-tools">${TAG} More: ${[lib, buddyLink()].filter(Boolean).join(SEP)}
        · <a href="javascript:;" class="frx-link frx-unlock-copy" data-frx-goal="${esc(g.key)}">Copy all steps</a>
        · <a href="javascript:;" class="frx-link frx-unlock-save" data-frx-goal="${esc(g.key)}">Download</a> <span class="frx-lead">(shows everything)</span></div>`;
  }
  const htmlText = (html) => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent.replace(/\s+/g, ' ').trim(); };
  function unlockText(g, depth = 0, seen = new Map([[g.key, '']])) {
    const pad = '  '.repeat(depth);
    const lines = [`${pad}HOW TO UNLOCK: ${goalPlace(g).toUpperCase()}`];
    if (!depth) lines.push(`From the FarmRPG Toolkit, ${dateText(Date.now())}. Counts are yours as of then.`, '='.repeat(60), '');
    for (const p of g.parts) {
      const nest = p.needs && goalByKey(p.needs);
      const open = nest && !goalComplete(nest);
      const nestHere = open && !seen.has(nest.key);
      const under = open && seen.get(nest.key); // its steps are already listed, under this part
      let next = htmlText(partNextHtml(p, nestHere || under ? 3 : 0));
      if (under) next = `${next ? `${next} · ` : ''}Needs ${goalPlace(nest)} first: its steps are under ${under} above.`;
      lines.push(`${pad}[${havePart(p) ? 'x' : ' '}] ${itemName(p.id)}: ${p.how}`);
      if (next && !havePart(p)) lines.push(`${pad}      ${next}`);
      if (nestHere) {
        seen.set(nest.key, itemName(p.id));
        lines.push(...unlockText(nest, depth + 3, seen).split('\n'));
      }
    }
    if (g.finish) lines.push(`${pad}[ ] Last step: ${g.finish}`);
    return lines.join('\n');
  }
  let looked = store.get('goals.looked', []);
  const goalLooked = (g) => looked.includes(g.key);
  function noteLooked(g) {
    if (goalLooked(g)) return;
    looked = [...looked, g.key];
    store.set('goals.looked', looked);
  }
  const unlockTrails = new Map(); // the page you came from, per page opened from it
  function openUnlock(key, from) {
    const g = goalByKey(key);
    if (!g) return;
    noteLooked(g);
    const trail = from ? [...(unlockTrails.get(from) || []), from] : [];
    unlockTrails.set(key, trail);
    toolkitPage(`frx-unlock-${key}`, `How to unlock ${goalPlace(g)}`, unlockHtml(g, trail));
  }
  onTapped('.frx-unlock-open, .frx-unlock-copy, .frx-unlock-save', (t) => { // core
    const g = goalByKey(t.dataset.frxGoal);
    if (!g) return;
    if (t.classList.contains('frx-unlock-open')) { openUnlock(g.key, t.dataset.frxFrom || ''); return; }
    const text = unlockText(g);
    if (t.classList.contains('frx-unlock-copy')) {
      const say = (words) => { t.textContent = words; setTimeout(() => { t.textContent = 'Copy all steps'; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => say('Copied'), () => say('Couldn\'t copy'));
      else say('Couldn\'t copy');
      return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text.replace(/\n/g, '\r\n')], { type: 'text/plain' }));
    a.download = `How to unlock ${goalPlace(g)}.txt`;
    document.body.append(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  });
  const unlockChip = (g, label = 'How to unlock') => `<a href="javascript:;" class="frx-chip frx-act frx-unlock-open" data-frx-goal="${esc(g.key)}"><i class="fa-solid fa-circle-question"></i> ${esc(label)}</a>`;
  const placeLocked = (kind, name) => Object.values(places).some((h) => h.startsWith(`${PLACE_PAGES[kind]}?`)) && !places[name];
  (() => {
    const TIERS = [
      ['best', 'Super Loves', 'Super'],
      ['loves', 'Loves'],
      ['likes', 'Likes'],
      ['hates', 'Hates'],
    ];
    const BASE_XP = GIFT_XP;
    const MARK = {
      best: ['/img/items/love_sm.png', 'Super Loves'],
      loves: ['/img/items/love_sm.png', 'Loves'],
      likes: ['/img/items/s_like.png', 'Likes'],
      hates: ['/img/items/s_hate.png', 'Hates'],
    };
    const TIER_CLASS = { best: 'frx-c-gold', loves: 'frx-c-love', likes: 'frx-c-like', hates: 'frx-c-bad', none: 'frx-c-faint' };
    const TIER_ORDER = { best: 0, loves: 1, likes: 2, none: 3, hates: 4 };
    const OVER_THE_MOON = MEAL.overTheMoon; // meals.js: more friendship XP (FACTS['gift.moon'], from the Library)
    const omgOdds = (n) => oneInText(100 / FACTS[n === 2 ? 'gift.omg2' : 'gift.omg1']); // core
    const OMG_TIMES = `${FACTS['gift.omgx'][0]} to ${FACTS['gift.omgx'][1]} times`;
    const TOTD_XP = `${FACTS['gift.totd']}x Friendship XP`;
    const pct = (key) => `+${pctText(FACTS[key])}`; // core
    const shortXp = (n) => (n >= 1e6 ? `${Math.round(n / 1e6)}M` : num(n)); // 100000000 -> "100M"
    const tierOf = giftTier; // core
    dataCheck({
      key: 'totd', feature: 'friendship', page: 'npclevels.php', label: 'Friendship Levels', why: `today's Townsfolk of the Day (${TOTD_XP})`,
      status: () => (totdToday() ? { state: 'ok', note: `Today: ${totdToday()}` } : { state: 'missing', note: 'Not seen today' }), // core
    });
    dataCheck({
      key: 'given', feature: 'friendship', page: 'npclevels.php', label: 'Mailboxes', why: 'which gifts you\'ve already given each townsfolk',
      status: () => {
        const emptied = Object.entries(giftsGivenRaw()).filter(([, v]) => v && !Array.isArray(v) && !(v.ids || []).length && Object.keys(v.tiers || {}).length).map(([n]) => n);
        return emptied.length ? { state: 'old', note: `Open ${andList(emptied)}'s mailbox${emptied.length === 1 ? '' : 'es'}` } : { state: 'ok', note: 'Up to date' };
      },
    });
    const isTotd = isTotdNpc; // core
    const detectedPerks = detectedFriendshipPerks;
    const perkSig = friendshipPerkSig;
    const perks = friendshipPerks;
    const perkText = (p) => [p.primer ? 'Friendship Primer' : '', p.omg ? (p.omg === 2 ? 'O.M.G I and II' : 'O.M.G') : '']
      .filter(Boolean).join(', ') || 'none';
    const sourceText = (p) => ({
      manual: 'changed by you', found: 'read from your perks', partial: 'only partly seen, so XP may be low',
      none: 'not seen yet, so XP may be off',
    }[p.source]);
    const multiplier = giftMultiplier; // core
    const preview = (page, gain) => levelPreview(mailboxXp(page), gain); // core
    const givenRaw = giftsGivenRaw;
    const given = giftsGiven;
    const greyGiven = () => store.get('friendship.greyGiven', true);
    function cardMark(card) {
      const lvl = (card.textContent.match(/Level\s+(\d+)/) || [])[1];
      const bar = card.querySelector('.progressbar[data-progress]');
      return lvl ? `${Number(lvl)}:${bar ? bar.dataset.progress : ''}` : '';
    }
    function markMatches(name, known, card) {
      const now = cardMark(card);
      if (known.mark === now) return true;
      const [lvl, progress] = now.split(':');
      if (known.mark && !known.mark.includes('.') && known.mark === `${lvl}:${Math.round(parseFloat(progress) || 0)}`) {
        const all = givenRaw();
        all[name] = { ...known, mark: now };
        store.set('friendship.given', all);
        return true;
      }
      return false;
    }
    function syncGiven(page) {
      if (!greyGiven() || !(showRow('loves') || showRow('likes'))) return;
      const list = [...page.querySelectorAll('.frx-fg-gifts')].map((box) => {
        const name = box.dataset.frxNpc;
        const card = box.closest('.col-33');
        const link = card && card.querySelector('a[href*="mailbox.php"]');
        return link ? { id: name, card, url: link.getAttribute('href'), why: `gifts already given (${name})` } : null;
      }).filter(Boolean);
      const fresh = ({ id, card }) => {
        const known = givenRaw()[id];
        return !!known && !Array.isArray(known) && (!known.mark || markMatches(id, known, card));
      };
      readSpaced(page, 'given', list, fresh, ({ id }, doc) => rememberGiven(doc, NPC_LIST.find((p) => p.name === id)), // core
        () => { page.frxGivenKey = null; applyGiven(page); });
    }
    const folded = () => foldedKeys().filter((k) => k.startsWith('friendship.'));
    const showRow = (key) => opt('friendship', `show${key}`);
    const rowChips = () => TIERS.map(([key, label, short]) => optionChip('friendship', `show${key}`, short || label, { cls: 'frx-fg-show', check: true })).join(''); // core
    function applyGiven(page) {
      const all = given();
      const key = JSON.stringify([greyGiven(), all, showRow('loves'), showRow('likes')]);
      if (page.frxGivenKey === key) return;
      page.frxGivenKey = key;
      page.querySelectorAll('.frx-fg-gifts').forEach((box) => {
        const ids = greyGiven() ? all[box.dataset.frxNpc] || [] : [];
        box.querySelectorAll('.frx-fg-loves a[data-frx-id], .frx-fg-likes a[data-frx-id]').forEach((a) => {
          a.classList.toggle('frx-given', ids.includes(Number(a.dataset.frxId)));
        });
        box.querySelectorAll('.frx-fg-loves, .frx-fg-likes').forEach((row) => {
          const icons = row.querySelectorAll('a[data-frx-id]');
          row.classList.toggle('frx-fg-all-given', icons.length > 0 && [...icons].every((a) => a.classList.contains('frx-given')));
        });
      });
      const note = page.querySelector('.frx-fg-synced');
      if (note) {
        const known = [...page.querySelectorAll('.frx-fg-gifts')].filter((b) => all[b.dataset.frxNpc]).length;
        const total = page.querySelectorAll('.frx-fg-gifts').length;
        note.textContent = !greyGiven() || !(showRow('loves') || showRow('likes')) ? ''
          : known < total ? `Faded: already given; a row with everything given is hidden. Checking mailboxes: ${known} / ${total}.`
            : 'Faded: already given; a row with everything given is hidden.';
      }
    }
    function enhanceLevels(page) {
      page.querySelectorAll('.col-33').forEach((card) => {
        if (card.querySelector('.frx-fg-gifts') || !card.querySelector('.progressbar')) return;
        const strong = card.querySelector('strong');
        const npc = npcFor(card.querySelector('a img.itemimg'), strong && strong.textContent);
        if (!npc) return;
        const box = document.createElement('div');
        box.className = 'frx-fg-gifts';
        box.dataset.frxNpc = npc.name;
        box.innerHTML = TIERS.filter(([key]) => npc[key].length).map(([key, label, short]) => `
          <div class="frx-fg-row frx-fg-${key}" data-frx-fold-box="friendship.${key}">
            <a href="javascript:;" class="frx-fg-label ${TIER_CLASS[key]}" data-frx-fold="friendship.${key}"${short ? ` title="${label}"` : ''}>${short || label}<span class="frx-fold-count"> (${npc[key].length})</span></a>
            <span class="frx-fg-icons frx-fold-body">${npc[key].map((id) => itemIcon(id).replace('<a ', `<a data-frx-id="${id}" `)
              + (key === 'best' && npc.xp[id] ? `<span class="frx-fg-big">${shortXp(npc.xp[id])} XP</span>` : '')).join('')}</span>
          </div>`).join('');
        card.appendChild(box);
        page.frxGivenKey = null;
      });
      page.querySelectorAll('.frx-fg-gifts').forEach((box) => {
        const card = box.closest('.col-33');
        const npc = NPC_LIST.find((p) => p.name === box.dataset.frxNpc);
        const on = !!npc && isTotd(npc);
        if (card) card.classList.toggle('frx-fg-totd', on);
        let tag = box.querySelector('.frx-fg-totd-line');
        if (on && !tag) box.insertAdjacentHTML('afterbegin', `<div class="frx-fg-totd-line">Townsfolk of the Day · ${TOTD_XP}</div>`);
        if (!on && tag) tag.remove();
      });
      TIERS.forEach(([key]) => page.classList.toggle(`frx-fg-no-${key}`, !showRow(key)));
      applyFolds(page);
      applyGiven(page);
      syncGiven(page);
      if (!page.querySelector('.frx-fg-everyone')) {
        const title = titleBlock(page, /Current Levels/i);
        if (title) {
          const note = document.createElement('div');
          note.className = 'card frx-fg-everyone';
          const all = townsfolkNow(); // core: townsfolk the game has now
          const superXp = Math.max(0, ...all.flatMap((p) => p.best.map((id) => p.xp[id] || 0)));
          const gifts = Object.entries(UNIVERSAL).map(([id, [xp, not]]) => `${itemIcon(Number(id))} ${esc(item(id).name)} (${num(xp)} XP${not.length ? `; not ${esc(not.join(' or '))}` : ''})`);
          const list = andList(gifts);
          note.innerHTML = `<div class="card-content"><div class="card-content-inner">
            ${TAG} Everyone loves ${list}.
            <b class="frx-c-gold">Super Loves</b> give about ${num(superXp)} XP each, but only to that townsfolk.
            Tap a row's name to fold it.
            <div class="frx-fg-rows"></div>
            <div class="frx-fg-synced"></div></div></div>`;
          title.after(note);
          page.frxGivenKey = null;
          applyGiven(page);
        }
      }
      const rows = page.querySelector('.frx-fg-rows');
      if (rows) setHtml(rows, `<span class="frx-lead">Rows shown:</span> ${rowChips()}`); // core
    }
    function updateXp(li) {
      const span = li.querySelector('.frx-fg-xp');
      const input = li.querySelector('input.qty');
      const page = li.closest('.page');
      if (!span || !page || !page.frxNpc) return;
      const each = Math.round(Number(span.dataset.each) * multiplier(page.frxNpc));
      const qty = Math.max(0, parseInt(input && input.value, 10) || 0);
      const sign = (n) => (n > 0 ? '+' : '') + num(n);
      setHtml(span, `<b class="${TIER_CLASS[li.dataset.frxTier] || ''}">${sign(each)} XP</b> each`
        + (qty > 1 ? `, ${sign(each * qty)} for ${num(qty)}` : '')
        + esc(qty > 0 ? preview(page, each * qty) : ''));
    }
    const redraw = (page) => {
      if (!page.frxNpc) return;
      superCard(page, page.frxNpc);
      multiplierCard(page, page.frxNpc);
      page.querySelectorAll('li').forEach(updateXp);
    };
    function multiplierCard(page, npc) {
      let card = page.querySelector('.frx-fg-settings');
      if (!card) {
        const anchor = page.querySelector('.frx-fg-super') || titleBlock(page, /Discovered|Put something in/i);
        if (!anchor) return;
        card = document.createElement('div');
        card.className = 'card frx-fg-settings';
        anchor.before(card);
      }
      const p = perks();
      const lines = [];
      if (isTotd(npc)) lines.push(`<b class="frx-c-gold">${TOTD_XP}</b>: Townsfolk of the Day`);
      else if (!totdToday()) lines.push(`Townsfolk of the Day (${TOTD_XP}) not seen today: open ${gameLink('Home')}`); // a step: never grey
      const moonEnd = effectEnd(OVER_THE_MOON);
      if (moonEnd) {
        lines.push(`<b class="frx-c-good">${pct('gift.moon')}</b>: Over The Moon (until ${clockText(moonEnd)})`);
      }
      if (bonus('friendship')) lines.push(`<b class="frx-c-good">+${bonus('friendship')}%</b>: event`);
      if (p.primer) lines.push(`<b class="frx-c-good">${pct('gift.primer')}</b>: Friendship Primer`);
      if (p.omg) {
        lines.push(`<b class="frx-c-good">Lucky gifts</b>: O.M.G, ${omgOdds(p.omg)} gifts get ${OMG_TIMES} the XP (not counted below)`);
      }
      const source = p.source === 'found' ? '' : `Perks ${sourceText(p)}. `; // it says whether the XP can be trusted: never grey
      lines.push(`${source}<a href="javascript:;" class="frx-tk-open frx-link">Change perks</a>`);
      const any = isTotd(npc) || moonEnd || bonus('friendship') || p.primer || p.omg;
      const html = `<div class="card-content"><div class="card-content-inner frx-fg-mult">
        ${TAG} <strong>${any ? 'Extra XP here (in the XP below)' : 'No extra XP here right now'}</strong>
        ${lines.map((l) => `<div>${l}</div>`).join('')}
        </div></div>`;
      setHtml(card, html);
    }
    function superCard(page, npc) {
      const ids = Object.keys(npc.xp).sort((a, b) => npc.xp[b] - npc.xp[a]);
      if (!ids.length) return;
      const owned = (id) => {
        const btn = giveButton(page, id); // core (a full mailbox's "FULL!" buttons too)
        const max = btn && btn.closest('li').querySelector('.max-give');
        return max ? Number(max.dataset.numLeft) || 0 : 0;
      };
      const html = `<div class="card-content"><div class="card-content-inner">
        ${TAG} <strong>Big XP gifts for ${esc(npc.name)}</strong>
        ${ids.map((id) => {
          const have = owned(id);
          // The XP you'd get, with the same multiplier as the rows below ("+1,925 XP each"), so the two never disagree.
          // Colour only on the XP amount; your count the shared way ("12 / 5,078", red at the cap), from this page.
          return `<div class="frx-fg-super-row">${itemIcon(id, 'frx-icon frx-icon-lg')} <strong>${esc(itemName(id))}</strong>:
            <b class="frx-c-gold">+${num(Math.round(npc.xp[id] * multiplier(npc)))} XP</b> each · ${countOfHtml(have)}</div>`;
        }).join('')}
        </div></div>`;
      let card = page.querySelector('.frx-fg-super');
      if (!card) {
        const title = titleBlock(page, /Discovered|Put something in/i);
        if (!title) return;
        card = document.createElement('div');
        card.className = 'card frx-fg-super';
        title.before(card);
      }
      setHtml(card, html);
    }
    function notGivenCard(page, npc) {
      const done = new Set(given()[npc.name] || []);
      const owned = (id) => !!giveButton(page, id); // core
      const rows = [['loves', 'Loves'], ['likes', 'Likes']].map(([key, label]) => {
        const ids = npc[key].filter((id) => !done.has(id) && !owned(id));
        if (!ids.length) return '';
        const chips = ids.map((id) => {
          return itemChip(id, esc(itemName(id))); // core
        }).join('');
        return `<div class="frx-fg-ng-row"><span class="frx-lead ${TIER_CLASS[key]}">${label}:</span> ${chips}</div>`;
      }).filter(Boolean);
      let card = page.querySelector('.frx-fg-notgiven');
      if (!rows.length) { if (card) card.remove(); return; }
      const html = `<div class="card-content"><div class="card-content-inner">
        ${TAG} <strong>Not given yet, none on hand</strong>${rows.join('')}</div></div>`;
      if (!card) {
        const title = titleBlock(page, /Discovered|Put something in/i);
        if (!title) return;
        card = document.createElement('div');
        card.className = 'card frx-fg-notgiven';
        title.before(card);
      }
      setHtml(card, html);
    }
    function itemPageNote(page) {
      const id = Number(pageQuery(page).id) || 0;
      if (!id || page.frxFgItem === id) return;
      const all = given();
      const groups = TIERS.map(([key, label]) => {
        const who = townsfolkNow().filter((p) => tierOf(p, id) === key); // core: townsfolk the game has now; giftTier
        if (!who.length) return '';
        if (key === 'loves' && UNIVERSAL[id]) {
          const not = UNIVERSAL[id][1];
          return `<b>${label}:</b> everyone${not.length ? ` but ${esc(andList(not))}` : ''}`;
        }
        const names = who.map((p) => {
          const done = key !== 'best' && key !== 'hates' && (all[p.name] || []).includes(id);
          return buddyName(done ? `<span class="frx-fg-done">${tipHtml(esc(p.name), 'Already given')}</span>` : esc(p.name), 'townsfolk', p.name);
        }).join(', ');
        return `<b>${label}:</b> ${names}`; // one line, so no colours (style guide); bold labels
      }).filter(Boolean);
      const details = titleBlock(page, /Item Details/i);
      const list = underTitle(details, '.list-block'); // core (also finds it inside the game's card)
      if (!list) return; // the game hasn't drawn its list yet: try again on the next check
      page.frxFgItem = id;
      noteAt(page, 'frx-fg-itemnote', list, 'after', groups.join(SEP)); // core: the tag comes with it; '' removes it
    }
    function sortItemList(page) {
      const title = titleBlock(page, /Put something in/i);
      const block = underTitle(title, '.list-block'); // core
      const ul = block && block.querySelector('ul');
      if (!ul) return;
      const rows = [...ul.children].filter((li) => li.dataset.frxTier);
      const owned = (li) => Number((li.querySelector('.max-give') || {}).dataset?.numLeft) || 0;
      reorderRows(rows, (a, b) => // core: the game's order within ties
        (TIER_ORDER[a.dataset.frxTier] - TIER_ORDER[b.dataset.frxTier])
        || (b.dataset.frxEach - a.dataset.frxEach)
        || (b.dataset.frxEach * owned(b) - a.dataset.frxEach * owned(a)));
    }
    function enhanceMailbox(page) {
      const level = page.querySelector('#npc_level');
      const npc = mailboxNpc(page); // core
      if (!npc) return;
      page.frxNpc = npc;
      if (!page.frxChecked) {
        page.frxChecked = true;
        refreshEffects().then(() => redraw(page));
      }
      const bar = page.querySelector('.currentnpc.progressbar');
      const barSig = `${level.textContent}:${bar ? bar.dataset.progress : ''}`;
      if (page.frxBarSig && page.frxBarSig !== barSig) page.querySelectorAll('li').forEach(updateXp);
      page.frxBarSig = barSig;
      let added = false;
      giveButtons(page).forEach((btn) => { // core
        const li = btn.closest('li');
        if (!li || li.querySelector('.frx-fg-xp')) return;
        added = true;
        const id = Number(btn.dataset.id);
        const tier = tierOf(npc, id);
        const each = npc.xp[id] || BASE_XP[tier];
        li.dataset.frxTier = tier;
        li.dataset.frxEach = each;
        const strong = li.querySelector('.item-title strong');
        if (strong && MARK[tier] && !strong.querySelector('img')) {
          strong.insertAdjacentHTML('beforeend',
            ` <img class="frx-fg-mark frx-fg-mark-${tier}" src="${MARK[tier][0]}" title="${MARK[tier][1]}">`);
        }
        const holder = li.querySelector(`[id="${btn.dataset.randid}-${btn.dataset.id}"]`) || (strong && strong.parentElement);
        if (!holder) return;
        const span = document.createElement('div');
        span.className = 'frx-fg-xp';
        span.dataset.each = each;
        span.title = `Friendship XP, with the extra XP above. A lucky gift (O.M.G) gets ${OMG_TIMES} this.`;
        holder.appendChild(span);
        updateXp(li);
      });
      if (added) sortItemList(page);
      superCard(page, npc);
      notGivenCard(page, npc);
      multiplierCard(page, npc);
    }
    feature({
      id: 'friendship',
      category: 'Townsfolk and quests', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-fg'],
      name: 'Friendship Gifts',
      summary: 'Loves, likes and hates; XP per gift in mailboxes',
      description: 'Friendship Levels shows each townsfolk\'s super loves, loves and likes, and hates if you switch them on (each row has a switch, here and on the page), four townsfolk per row on wide screens. Their mailbox marks every item with the XP it gives (Townsfolk of the Day, Over The Moon, event bonuses and your perks included), shows the level it would take you to, and sorts the best gifts to the top.',
      options: [
        { key: 'levels', label: 'Loves, likes and hates on Friendship Levels' },
        ...TIERS.map(([key, label]) => ({ key: `show${key}`, label: `Friendship Levels: the ${label} row`, ...(key === 'hates' ? { default: false } : {}) })),
        { key: 'fourcol', label: 'Four townsfolk per row on Friendship Levels on wide screens (phones keep three)' },
        { key: 'mailbox', label: 'XP, level preview and best-first sorting in mailboxes' },
        { key: 'itempage', label: 'On item pages: which townsfolk love, like or hate it' },
      ],
      settings(el) {
        const p = perks();
        el.insertAdjacentHTML('beforeend', `<div class="frx-setting-extra">
          <label><input type="checkbox" name="frx-grey" ${greyGiven() ? 'checked' : ''}> On Friendship Levels, fade loves and likes
            you've already given (hates never fade). Read from each townsfolk's mailbox: when you open it, and in the
            background only when something changed.</label>
          <div class="frx-fg-unfold" ${folded().length ? '' : 'hidden'}>Folded rows: ${folded().length}.
            <a href="javascript:;" class="frx-link">Unfold all</a></div>
          <div class="frx-opt-group">Perks used for XP</div>
          <label><input type="checkbox" name="frx-primer" ${p.primer ? 'checked' : ''}> Friendship Primer (${pct('gift.primer')})</label>
          <label>O.M.G perks: <select name="frx-omg">
            ${[0, 1, 2].map((n) => `<option value="${n}" ${(p.omg || 0) === n ? 'selected' : ''}>${n ? `${n} (${omgOdds(n)} gifts get ${OMG_TIMES} the XP)` : 'none'}</option>`).join('')}
          </select></label>
          <div class="frx-fg-perknote"></div></div>`);
        const box = el.querySelector('.frx-setting-extra:last-child');
        const note = box.querySelector('.frx-fg-perknote');
        const showNote = () => {
          const now = perks();
          const found = detectedPerks();
          const seen = perksCheckedAt() ? when(perksCheckedAt()) : ''; // core's "Wed 3:15 PM"
          const fresh = setHtml(note, now.source === 'found'
            ? `Read from your Perks and Farm Supply pages${seen ? ` (${esc(seen)})` : ''}. Change them here if they're wrong.`
            : now.source === 'manual' && found
              ? `Changed by you. Your perks pages show: ${esc(perkText(found))}. <a href="javascript:;" class="frx-fg-useperks frx-link">Use those</a>`
              : perksUnseenText()); // core: the same words as the Flea Market's
          const use = note.querySelector('.frx-fg-useperks');
          if (use && fresh) use.addEventListener('click', (e) => {
            e.preventDefault();
            store.set('friendship.perks', null);
            const q = perks();
            box.querySelector('[name=frx-primer]').checked = q.primer;
            box.querySelector('[name=frx-omg]').value = String(q.omg);
            showNote();
          });
        };
        showNote();
        box.querySelector('.frx-fg-unfold a').addEventListener('click', (e) => {
          e.preventDefault();
          unfoldAll('friendship.');
          e.target.parentElement.hidden = true;
        });
        box.addEventListener('change', (e) => {
          if (e.target.name === 'frx-grey') { store.set('friendship.greyGiven', e.target.checked); return; }
          store.set('friendship.perks', {
            primer: box.querySelector('[name=frx-primer]').checked,
            omg: Number(box.querySelector('[name=frx-omg]').value),
            basis: perkSig(detectedPerks()), // stays until your perks are found to be different
          });
          showNote();
        });
      },
      css: `
        .frx-fg-gifts { margin: 6px 4px 0; text-align: left; font-size: var(--frx-size-note); line-height: 1.25; }
        .frx-fg-row { display: flex; align-items: flex-start; gap: 4px; margin-bottom: 4px; }
        .frx-fg-label { flex: 0 0 52px; font-weight: 600; padding-top: 3px; cursor: pointer; white-space: nowrap; } /* room for core's fold arrow */
        .frx-fg-icons { display: flex; flex-wrap: wrap; gap: 2px; }
        .frx-fg-icons .frx-icon { width: 22px !important; height: 22px !important; }
        .frx-fg-best .frx-icon, .frx-fg-mark-best { filter: drop-shadow(0 0 3px var(--frx-gold)); }
        .frx-fg-mark { width: 16px !important; height: 16px !important; } /* was inline: beats the game's picture sizes */
        .frx-fg-hates .frx-icon { opacity: .6; }
        .frx-fg-icons a.frx-given .frx-icon { opacity: .28; filter: grayscale(1); }
        /* On a phone a row's name takes taps over its row's own margins and no further: the next row's name is right
           under it, the gift icons right beside it. */
        @media (max-width: ${PHONE_W}px) {
          .frx-fg-label { position: relative; }
          .frx-fg-label::after { content: ''; position: absolute; inset: -2px 0 -2px -4px; }
        }
        .frx-fg-row.frx-fg-all-given { display: none; }
        ${TIERS.map(([key]) => `.frx-fg-no-${key} .frx-fg-row.frx-fg-${key}`).join(', ')} { display: none; } /* a row switched off */
        .frx-fg-rows { margin-top: 6px; }
        .frx-fg-show { padding: 3px 12px; margin: 2px 6px 2px 0; }
        .frx-fg-show:not(.is-on) { opacity: .6; }
        .frx-fg-big { color: var(--frx-gold); font-weight: bold; padding: 3px 4px 0 1px; }
        .frx-fg-synced { margin-top: 4px; font-size: var(--frx-size-note); color: var(--frx-text); } /* "Checking mailboxes: 5 / 30": a count, never grey */
        .frx-fg-row.is-folded .frx-fg-label { flex-basis: auto; opacity: .75; }
        @media (min-width: 1400px) {
          .frx-fg-4col { display: flex; flex-wrap: wrap; }
          .frx-fg-4col > .row.no-gutter { display: contents; }
          .frx-fg-4col .col-33 { width: 25% !important; flex: 0 0 25% !important; }
        }
        .frx-icon-lg { width: 26px !important; height: 26px !important; }
        .frx-fg-super-row { margin: 4px 0; }
        .frx-fg-ng-row { margin: 4px 0; line-height: 2; font-size: var(--frx-size-note); }
        .frx-fg-itemnote { color: var(--frx-text); }
        .col-33.frx-fg-totd { outline: 2px solid var(--frx-gold); outline-offset: -4px; border-radius: 10px; }
        .frx-fg-totd-line { margin: 0 0 4px; text-align: center; font-size: var(--frx-size-note); font-weight: bold; color: var(--frx-gold); }
        .frx-fg-done { opacity: .5; }
        .frx-fg-ng-row .frx-lead { font-weight: bold; }
        .frx-fg-xp { font-size: var(--frx-under); color: var(--frx-text); margin-top: 2px; } /* core: a line under a name */
        .frx-fg-mult { font-size: var(--frx-size-body); line-height: 1.5; }
        .frx-fg-mult > div { font-size: var(--frx-size-note); }
      `,
      init() {
        onAmountChange((e, row) => {
          const li = row.closest('.page[data-page="mailbox"] li');
          if (li) requestAnimationFrame(() => updateXp(li));
        });
        onEffectsChange(() => pages('mailbox').forEach(redraw)); // Over The Moon started or ran out
        onPerksChange(() => pages('mailbox').forEach(redraw));
      },
      scan() {
        if (opt('friendship', 'levels')) pages('npclevels').forEach(enhanceLevels);
        if (opt('friendship', 'itempage')) pages('item').forEach(itemPageNote);
        pages('npclevels').forEach((page) => {
          const card = page.querySelector('.row.no-gutter > .col-33');
          const box = card && card.parentElement.parentElement;
          if (box) box.classList.toggle('frx-fg-4col', !!opt('friendship', 'fourcol'));
        });
        if (opt('friendship', 'mailbox')) pages('mailbox').forEach(enhanceMailbox);
      },
    });
  })();
  (() => {
    const KEYWORDS = new RegExp(
      '(?<amt>\\+?\\d+(?:-\\d+)?(?:%|\\s?(?:mins?|minutes?|hours?|actions?|spins?|uses?)\\b))'
      + '|(?<mult>\\b\\d+x\\b|\\bx\\d+\\b|\\b(?:double|triple|twice)\\b)'
      + '|(?<act>\\b(?:harvest(?:ing|s)?|crops?|farm(?:ing)?|fishing|fish|nets?|explor(?:e|ing)|cider|lemonade|arnold palmers?|APs?|cooking|crafting|mastery|friendship|sawmill|pets?|market|silver|stamina|wheel of borgen|hide|exchange center|chat)\\b)',
      'gi',
    );
    function highlight(root) {
      if (!root || root.dataset.frxHl || !opt('food', 'keywords')) return;
      root.dataset.frxHl = '1';
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      for (const node of nodes) {
        const text = node.nodeValue;
        if (!text.trim() || node.parentElement.closest('.frx-food-act, .frx-food-mult, .frx-food-amt, script, style, input')) continue;
        KEYWORDS.lastIndex = 0;
        let match;
        let last = 0;
        const frag = document.createDocumentFragment();
        while ((match = KEYWORDS.exec(text))) {
          if (match.index > last) frag.append(text.slice(last, match.index));
          const span = document.createElement('span');
          span.className = match.groups.amt ? 'frx-food-amt' : match.groups.mult ? 'frx-food-mult' : 'frx-food-act';
          span.textContent = match[0];
          frag.append(span);
          last = match.index + match[0].length;
        }
        if (!last) continue;
        frag.append(text.slice(last));
        node.replaceWith(frag);
      }
    }
    function plain(html) {
      const d = document.createElement('div');
      d.innerHTML = html.replace(/<br\s*\/?>/gi, ' ');
      return d.textContent.replace(/\s+/g, ' ').trim();
    }
    function enhancePanel(panel) {
      const buttons = panel.querySelectorAll('a.usemealbtn');
      if (!buttons.length) return;
      panel.classList.add('frx-food-panel');
      for (const btn of buttons) {
        const cell = btn.closest('.quick-meal-item, .col-auto') || btn.parentElement;
        if (cell.querySelector('.frx-food-effect')) continue;
        const meal = MEALS[btn.dataset.id];
        const desc = plain(btn.dataset.description || '');
        const box = document.createElement('div');
        box.className = 'frx-food-effect';
        box.textContent = meal ? (meal.short || meal.effect) : desc;
        if (meal && meal.lasts) {
          const lasts = document.createElement('span');
          lasts.className = 'frx-food-lasts';
          lasts.textContent = mealAdds(meal) ? `${meal.lasts} · +${num(mealAdds(meal))} each` : meal.lasts;
          box.append(lasts);
        }
        const name = cell.querySelector('.quick-meal-name')
          || [...cell.querySelectorAll('span')].find((s) => s.textContent.trim() === btn.dataset.name);
        (name || btn).after(box);
        cell.title = `${btn.dataset.name}: ${meal ? meal.full.join(' ') : desc}`;
        highlight(box);
      }
    }
    function enhanceItemPage(page) {
      if (page.dataset.frxFood) return;
      const meal = MEALS[page.dataset.itemId];
      if (!meal) return;
      page.dataset.frxFood = '1';
      const img = page.querySelector('#img');
      if (img) {
        highlight(img);
        if (meal.vague && opt('food', 'real')) {
          const note = document.createElement('div');
          note.className = 'frx-card frx-food-real frx-info-host';
          note.innerHTML = `${TAG} <b class="frx-c-muted">Real effect:</b> ${esc(mealShort(meal))}${infoButton()}${infoBlock(meal.full, meal.library)}`;
          img.append(note);
          highlight(note);
        }
      }
      const about = titleBlock(page, /About this Item/i);
      const card = underTitle(about, '.card'); // core
      if (card) highlight(card);
    }
    function kitchenCounts(page, select) {
      invForPage(page, 'My Kitchen opened (your meal counts)'); // core
      const rows = [];
      for (const o of select.options) {
        if (!Number(o.value)) continue;
        if (o.dataset.frxText === undefined) o.dataset.frxText = o.textContent;
        const m = o.dataset.frxText.trim().match(/^(.*?)\s*(\([\d,]+\))$/);
        const have = invCount(o.value);
        rows.push({ o, cells: [m ? m[1] : o.dataset.frxText.trim(), m ? m[2] : '',
          have === undefined ? '' : `${num(have)}${invState().cap ? ` / ${num(invState().cap)}` : ''}`,
          eventsOn('kitchen') && eventItem(o.value) ? `Event: ${eventWords(eventItem(o.value)) || 'yes'}` : ''] });
        o.classList.toggle('frx-opt-max', capClass(o.value) !== '');
      }
      lineUpOptions(select, rows, [{}, { sep: ' ', right: true }, { right: true }, {}]); // core
      faceSelect(select, capClass(select.value) !== ''); // core
    }
    function enhanceKitchen(page) {
      const select = page.querySelector('select.mealloadid');
      if (!select) return;
      if (opt('food', 'counts')) kitchenCounts(page, select);
      const row = select.closest('.row') || select.parentElement;
      const meal = MEALS[select.value];
      const event = eventsOn('kitchen') && Number(select.value) ? eventMark(eventItem(select.value)) : ''; // core
      const count = [opt('food', 'counts') && Number(select.value) && invCount(select.value) !== undefined
        ? `<span class="frx-lead">You have</span> ${countHtml(select.value)}` : '', event].filter(Boolean).join(SEP);
      let effect = meal && opt('food', 'kitchen') ? `${esc(mealShort(meal))}${infoButton()}` : '';
      if (opt('food', 'stirwarn') && cookingState()) {
        const hit = cookingState().ovens.map((o) => [o.num, stirEnds(o)]).filter(([, s]) => s.length);
        const lost = [...new Set(hit.flatMap(([, s]) => s))];
        if (lost.length) {
          effect = `<b class="frx-c-warn"><i class="fa-solid fa-triangle-exclamation"></i> Stir now ends the ${andList(lost)} timer${lost.length > 1 ? 's' : ''}</b>`
            + ` · oven${hit.length > 1 ? 's' : ''} ${andList(hit.map(([n]) => String(n)))}${meal ? infoButton() : ''}`;
        }
      }
      const html = count || effect
        ? `<div>${TAG} ${count || effect}</div>${count && effect ? `<div>${effect}</div>` : ''}${meal && opt('food', 'kitchen') ? infoBlock(meal.full, meal.library) : ''}` : '';
      const old = row.parentElement.querySelector('.frx-food-cook');
      if (old && old.frxHtml !== html) old.classList.remove('is-open'); // a new meal closes the last one's ⓘ text
      const box = placeBeside(row.parentElement, 'frx-food-cook frx-info-host', select, row, html); // core
      if (box && box.frxHl !== html) { box.frxHl = html; delete box.dataset.frxHl; highlight(box); }
    }
    feature({
      id: 'food',
      category: 'Kitchen and meals', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-food'],
      name: 'Food Enhancement',
      summary: 'What each meal really does',
      description: 'Shows what each meal really does and how long it lasts, in the Quick Meals panel, on meal item pages and in My Kitchen for the meal you pick, with key words highlighted.',
      options: [
        { key: 'panel', label: 'Effect and how long it lasts under each meal in Quick Meals' },
        { key: 'real', label: '"Real effect" note on meal item pages when the game\'s text is vague' },
        { key: 'kitchen', label: 'What the meal you pick in My Kitchen does' },
        { key: 'stirwarn', label: 'My Kitchen: a warning when a stir now would end a taste or season timer (the Library\'s Cooking page)' },
        { key: 'counts', label: 'My Kitchen: how many of each meal you have, in its meal list and on that line (red at your cap)' },
        { key: 'keywords', label: 'Key words in bold (amounts, multipliers, activities)' },
      ],
      css: `
        .frx-food-effect { font-size: var(--frx-size-small); line-height: 1.3; max-width: 104px; margin: 2px auto 0; white-space: normal; color: var(--frx-text); }
        .frx-food-effect .frx-food-lasts { display: block; color: var(--frx-text); } /* how long it lasts: a stat */
        .meal-picker.frx-food-panel { height: auto !important; max-height: 75vh; }
        .meal-picker.frx-food-panel .picker-modal-inner { overflow-y: auto; max-height: calc(75vh - 44px); }
        .frx-food-real { margin: 8px 8px 0; text-align: center; }
        /* Key words stand out by weight, not by colour, so a sentence stays easy to read. */
        .frx-food-act { font-weight: 600; }
        .frx-food-mult, .frx-food-amt { font-weight: 700; color: var(--frx-strong); }
      `,
      scan() {
        if (opt('food', 'panel')) document.querySelectorAll('.meal-picker').forEach(enhancePanel);
        pages('item').forEach((page) => { if (page.dataset.itemId) enhanceItemPage(page); });
        if (opt('food', 'kitchen') || opt('food', 'counts')) pages('kitchen').forEach(enhanceKitchen);
      },
      init() {
        onInventoryChange(() => { if (opt('food', 'counts')) pages('kitchen').forEach(enhanceKitchen); }); // core
        onWindowChange(() => pages('kitchen').forEach(enhanceKitchen)); // core: beside or under
        onCookingChange(() => { if (opt('food', 'stirwarn')) pages('kitchen').forEach(enhanceKitchen); }); // core
        onGameSelect('select.mealloadid', (select, page) => {
          if (page && (opt('food', 'kitchen') || opt('food', 'counts'))) enhanceKitchen(page);
        });
      },
    });
  })();
  (() => {
    const STEPS = [['stir', 'Stir', 'Time to stir', 'Stir All is ready in My Kitchen (10% off the cook time).'],
      ['taste', 'Taste', 'Time to taste', 'Taste All is ready in My Kitchen (bonus mastery).'],
      ['season', 'Season', 'Time to season', 'Season All is ready in My Kitchen (bonus XP).'],
      ['ready', 'Cooking done', 'Cooking done', 'A meal is ready to collect in My Kitchen.']];
    const HOW = REMIND_HOW; // core: the same choices in every feature's reminders
    const howOf = remindHow; // core
    const pushOf = (step) => (step === 'ready' ? 'kitchen' : step);
    const BUTTONS = [['cookreadyallbtn', 'ready'], ['stirmealall', 'stir'], ['tastemealall', 'taste'], ['seasonmealall', 'season']];
    const due = (t) => (!t ? '' : t <= Date.now() ? '<span class="frx-cook-ready">Ready now</span>' : `in <b>${countdown(t)}</b>`); // core
    function buttonTimes(page) {
      const first = page.querySelector('.stirmealall, .cookreadyallbtn');
      const row = first && first.parentElement;
      if (!row) return;
      const cells = [...row.children].map((b) => {
        const kind = (BUTTONS.find(([c]) => b.classList.contains(c)) || [])[1];
        return `<span>${kind ? due(nextCooking(kind)) : ''}</span>`; // core
      }).join('');
      placeHtml(page, 'frx-cook-timers', row, 'after', opt('cooking', 'timers') && cookingState() ? cells : ''); // core
    }
    function ovenLines(page) {
      for (const li of page.querySelectorAll('li[data-kitchen-oven]')) {
        const ovenNum = Number((li.querySelector('a[href*="oven.php?num="]')?.getAttribute('href') || '').match(/num=(\d+)/)?.[1]);
        const o = (cookingState() || { ovens: [] }).ovens.find((x) => x.num === ovenNum);
        const parts = o && o.meal ? ['stir', 'taste', 'season'].filter((s) => o[s] && o[s] < o.ready)
          .map((s) => `${STEPS.find(([k]) => k === s)[1]} ${due(o[s])}`) : [];
        rowLine(li, 'frx-cook-oven', opt('cooking', 'ovens') && parts.length ? parts.join(SEP) : ''); // core: a line under the name
      }
    }
    function draw() {
      let shown = false;
      for (const p of pages('kitchen')) {
        if (!onScreen(p)) continue;
        shown = true;
        buttonTimes(p);
        ovenLines(p);
      }
      return shown; // keep ticking while the Kitchen is on screen
    }
    function remind() {
      const list = [];
      for (const [step, , title, body] of STEPS) {
        const how = howOf(opt('cooking', `remind_${step}`));
        const at = nextCooking(step); // core
        if (at > Date.now()) list.push({ key: `${step}:${at}`, at, title, body, page: 'kitchen.php', how, feature: 'cooking', push: pushOf(step) });
      }
      setReminders(list, 'cooking'); // core
    }
    feature({
      id: 'cooking',
      category: 'Kitchen and meals', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-cook'],
      name: 'Cooking Help',
      summary: 'When to stir, taste and season, and reminders',
      description: 'In My Kitchen, under the game\'s four buttons: when Collect All, Stir All, Taste All and Season All are next ready; under each oven: its next steps. Every time is the game\'s own, read from My Kitchen whenever it\'s open. Reminders when a step is ready, chosen per step: in the game, or a system notification (in the game instead where your browser can\'t show one), each with a voice too if you like. Tapping a reminder opens My Kitchen. The Toolkit never presses anything for you, and reminders make no requests to the game.',
      options: [
        { key: 'timers', label: 'My Kitchen: when each of the four buttons is next ready' },
        { key: 'ovens', label: 'My Kitchen: each oven\'s next steps' },
        ...STEPS.map(([step, label]) => ({ key: `remind_${step}`, label: `Reminder: ${label}${step === 'ready' ? '' : ' ready'}`, remind: `${label}${step === 'ready' ? '' : ' ready'}`, push: pushOf(step), choices: HOW, default: 'off' })),
      ],
      init() {
        for (const [step] of STEPS) if (store.get('options', {})[`cooking.remind_${step}`] === 'both') setOpt('cooking', `remind_${step}`, 'system');
        onCookingChange(() => { remind(); this.scan(); }); // core
        onGameSelect('select[data-frx-opt^="cooking.remind_"]', () => setTimeout(remind, 0)); // core
        remind();
      },
      scan() {
        if (draw()) onTick(draw); // core: once a second while the Kitchen is on screen
      },
    });
  })();
  (() => {
    const SHOWN = 3; // names listed before "and N more"
    const count = countText; // core: "1 trade", "3 trades"
    const names = namesHtml;
    const labelled = labelledHtml;
    const said = saidHtml;
    const saidTip = saidTipHtml;
    function requestsHtml(req, openIds) {
      const now = Date.now();
      if (!req.length) return '';
      const live = req.filter((r) => !r[3] || r[3] > now);
      const done = live.filter((r) => questDone(r[0]));
      if (live.length === done.length) {
        return `${gameLink('Help Requests')}: ${tipHtml('Currently None Remaining', live.length
          ? `You completed:\n${tipList(live.map((r) => r[1]))}` : 'The requests that asked for it have ended')}`;
      }
      const mine = live.filter((r) => openIds.has(r[0]) && !questDone(r[0]));
      const rest = live.filter((r) => !openIds.has(r[0]) && !questDone(r[0]));
      const need = (r) => `${num(r[2])} needed`;
      const line = (r) => (UNLOCK_QUESTS[r[1]] ? ` · part of the "${UNLOCK_QUESTS[r[1]][0]}" questline, which unlocks ${UNLOCK_QUESTS[r[1]][1]}` : '');
      const restHtml = (r) => buddyName(UNLOCK_QUESTS[r[1]]
        ? unlockLink(UNLOCK_QUESTS[r[1]][1], esc(r[1])).replace(/title="/, `title="${esc(need(r) + line(r))} · `)
        : tipHtml(esc(r[1]), need(r)), 'quest', r[1]);
      const list = [
        ...mine.map((r) => [buddyName(`<a class="frx-link" href="quest.php?id=${r[0]}" title="${esc(need(r) + line(r))}, open"><b>${esc(r[1])}</b></a>`, 'quest', r[1]), `${r[1]} (${need(r)}, open)`]),
        ...rest.map((r) => [restHtml(r), `${r[1]} (${need(r)})`]),
      ];
      const shown = Math.max(mine.length, SHOWN);
      const more = [...list.slice(shown), ...done.map((r) => [null, `${r[1]} (completed)`])];
      return `${gameLink('Help Requests')}: ${list.slice(0, shown).map((x) => x[0]).join(', ')}${more.length
        ? ` and ${tipHtml(`${num(more.length)} more`, tipList(more.map((x) => x[1])))}` : ''}`;
    }
    function giftHtml(id) {
      const list = townsfolkNow().map((p) => { // core: only townsfolk the game has now
        const how = { best: 'Super Loves', loves: 'Loves', likes: 'Likes' }[giftTier(p, id)] || '';
        return how ? [buddyName(tipHtml(esc(p.name), how), 'townsfolk', p.name), `${p.name} (${how})`] : null;
      }).filter(Boolean);
      if (!list.length) return '';
      if (isOn('friendship') && opt('friendship', 'itempage')) return gameLink('Friendship Levels', `A gift:\n${tipList(list.map((x) => x[1]))}`, 'Gift');
      return `${gameLink('Friendship Levels', 'A gift these townsfolk love or like', 'Gift')}: ${names(list)}`;
    }
    const cardsText = (t) => `${t.slice(0, -1).map((n, i) => (n ? `${num(n)} ${CARD_SUITS[i][1]}` : '')).filter(Boolean).join(', ')} for ${num(t[t.length - 1])}`;
    function itemUses(id, name, page) {
      const saved = buddyItem(id, name, () => !page || page.isConnected);
      const d = saved && !saved.fail ? saved : null;
      const openIds = new Set((questsState().open || []).map((q) => q.id));
      const fromQuest = page && Number(pageQuery(page).quest_id);
      if (fromQuest) openIds.add(fromQuest);
      const uses = [];
      const from = [];
      const mining = miningUse(id);
      if (mining) uses.push(mining);
      const tools = mineTools(); // core: the data's mines plus pickaxes read from the game's item pages
      const unlocks = (UNLOCK_ITEMS[id] || []).filter((n) => !(tools[n] && tools[n].pick === id));
      if (unlocks.length) uses.push(`Unlocks: ${unlocks.map(placeLink).join(', ')}`);
      const nameOf = itemName; // core
      const boxes = Object.keys(CONTAINERS).filter((c) => CONTAINERS[c][3].some((r) => r[0] === id)).map(Number)
        .sort((a, b) => (shopsSelling(b).length ? 1 : 0) - (shopsSelling(a).length ? 1 : 0));
      if (boxes.length) {
        const shops = new Map();
        for (const c of boxes) for (const s of shopsSelling(c)) shops.set(s.url, { ...s, ids: [...((shops.get(s.url) || {}).ids || []), c] });
        const sale = [...shops.values()].map((s) => `on sale at <a class="frx-link" href="${esc(s.url)}">${esc(s.name)}</a>`
          + (s.ids.length === boxes.length ? '' : `: ${s.ids.map((c) => esc(nameOf(c))).join(', ')}`));
        from.push(labelled('Locksmith', boxes.map((c) => [itemLink(c), nameOf(c)]),
          'Opened at the Locksmith') + sale.map((x) => ` · ${x}`).join(''));
      }
      if (d) {
        const req = requestsHtml(d.req, openIds);
        if (req) uses.push(req);
        if (d.crafts) uses.push(said('Workshop', `Goes into ${count(d.crafts, 'craft')}`));
        if (d.meals) uses.push(said('My Kitchen', `Goes into ${count(d.meals, 'meal')}`));
        if (d.teaches) uses.push((phone) => `${phone ? 'Teaches' : 'teaches'} <b>${esc(d.teaches)}</b>`);
        if (d.wellIn) uses.push(said('Wishing Well', `${count(d.wellIn, 'possible result')} when you toss it in`));
        if (d.tradeIn) uses.push(said('Exchange Center', `${count(d.tradeIn, 'trade')}, when offered`));
        if (d.keyFor) uses.push(said('Locksmith', `Unlocks ${count(d.keyFor, 'container')}`));
        const libDrops = (LIB_DROPS[id] || []).filter(([kind, , months]) => !months || !d.drops.some((x) => x[0] === kind));
        const spots = (kind) => {
          const at = new Map();
          for (const [k, place, months] of [...d.drops, ...libDrops]) {
            const n = place.replace(/ Exploring$/, '');
            if (k === kind && !at.has(n)) at.set(n, months ? ` (${months})` : '');
          }
          return [...at].map(([n, m]) => [placeLink(n, kind) + m, n + m]);
        };
        from.push(labelled('Exploring', spots('explore')));
        from.push(labelled('Fishing', spots('fish')));
        from.push(labelled('Mining', spots('mine')));
        const seeds = spots('farm').map((x) => [esc(x[1]), x[1]]); // seeds aren't places: plain names
        if (seeds.length) from.push(`Farming: ${names(seeds)}`);
        if (d.craft) from.push(said('Workshop', 'Crafted'));
        if (d.cook) from.push(said('My Kitchen', 'Cooked'));
        const made = d.made.filter((m) => !(PRODUCED[id] || []).some((r) => r[0] === m));
        if (made.length) {
          from.push((phone) => (phone ? made.map((m) => `${esc(m)}: Made here`)
            : names(made.map((m) => [tipHtml(esc(m), 'Made here'), m]))));
        }
        if (d.buy !== null) from.push(saidTip('Shop', d.buy ? `Bought for ${num(d.buy)} Silver` : 'Bought in a shop'));
        if (d.flea) from.push(gameLink('Flea Market'));
        const camp = campHtml(id);
        if (camp) from.push(camp);
        if (d.cards && d.cards.length) {
          from.push((phone) => (phone ? `${gameLink('House of Cards')}: Trade ${d.cards.map(cardsText).join(SEP)}`
            : gameLink('House of Cards', `Trade:\n${tipList(d.cards.map(cardsText))}`)));
        }
        if (!boxes.length && d.boxes) from.push(said('Locksmith', `In ${count(d.boxes, 'container')}`));
        const got = [];
        const now = Date.now();
        const rew = (d.rew || []).filter((r) => {
          if (questDone(r[0]) !== true) return true;
          got.push(`Help Requests: ${r[1]} (completed)`);
          return false;
        });
        const running = rew.filter((r) => !r[2] || r[2] > now).length;
        if (running) from.push(said('Help Requests', `Reward for ${count(running, 'request')}`));
        else if (rew.length) {
          const ended = `Reward for ${count(rew.length, 'request')} that ${rew.length === 1 ? 'has' : 'have'} ended`;
          from.push((phone) => (phone ? said('Help Requests', ended)(phone) : gameLink('Help Requests', ended, 'Help Requests (ended)')));
        }
        const byNpc = new Map();
        d.npc.forEach(([n, lv]) => {
          if (friendLevelSeen(n) >= lv) got.push(`Townsfolk: ${n} (friendship level ${lv} reward)`);
          else byNpc.set(n, [...(byNpc.get(n) || []), lv]);
        });
        const levels = (lv) => `level${lv.length > 1 ? 's' : ''} ${lv.sort((a, b) => a - b).join(', ')}`;
        from.push(labelled('Friendship Levels', [...byNpc].map(([n, lv]) => [buddyName(tipHtml(esc(n), `Friendship ${levels(lv)} reward`), 'townsfolk', n), `${n} (${levels(lv)})`]), 'Townsfolk rewards', 'Townsfolk'));
        from.push(labelled('Pets', d.pets.map((n) => [buddyName(tipHtml(esc(n[0]), `Pet level ${n[1]}`), 'pet', n[0]), `${n[0]} (level ${n[1]})`])));
        if (d.skills.length) {
          const skills = d.skills.map((s) => s.charAt(0).toUpperCase() + s.slice(1)); // the game's names: "Crafting"
          from.push((phone) => (phone ? `Skill rewards: ${names(skills.map((s) => [esc(s), s]))}`
            : tipHtml('Skill rewards', `Level rewards:\n${tipList(skills)}`)));
        }
        if (d.tower) from.push(said('The Tower', 'Tower level rewards'));
        if (d.temple) from.push(gameLink('Temple of Reward'));
        if (d.wellOut) from.push(said('Wishing Well', 'Something you toss in can give it'));
        if (d.tradeOut) from.push(said('Exchange Center', 'When offered'));
        if (d.quiz) from.push(said('Schoolhouse', 'Quiz rewards'));
        const pws = (d.pws || []).filter((pw) => {
          if (pwEntered(pw) !== true) return true;
          got.push(`Secret Passwords: ${pw} (entered)`);
          return false;
        });
        if (pws.length) from.push(said('Secret Password Log', 'A Secret Password gives it', 'Secret Passwords'));
        if (d.cc) from.push(gameLink('Community Center'));
        if (got.length) from.push(tipHtml(`<b>${num(got.length)}</b> already received`, tipList(got)));
      }
      uses.push(...usedByLines(id));
      from.unshift(...producedLines(id));
      const gift = giftHtml(id);
      if (gift) uses.push(gift);
      for (const list of [uses, from]) for (let i = list.length - 1; i >= 0; i -= 1) if (!list[i]) list.splice(i, 1);
      const usable = !!MEALS[id] || !!SEEDS[id] || !!(page && titleBlock(page, /Use this Item/i))
        || !!(page && [...page.querySelectorAll('.item-title')].some((t) => /^\s*Use this Item/i.test(t.textContent)));
      const opens = !!CONTAINERS[id] || !!(d && d.opens)
        || !!(page && [...page.querySelectorAll('.list-block li')].some((li) => /This item can be opened/i.test(li.textContent)));
      const shown = !!page && ([...page.querySelectorAll('.list-block li .item-title')]
        .some((t) => /^\s*(Givable|Sell Price|Temple of Reward)\b/.test(t.textContent))
        || !!titleBlock(page, /^\s*(Cooking Use|About this item)/i));
      return {
        does: ARTIFACTS[id] || '', uses, from, opens, shown: shown || usable,
        loading: !saved, failed: !!(saved && saved.fail),
        quiet: !!d && !uses.length && !ARTIFACTS[id] && usable,
      };
    }
    function kindOf(html) {
      const d = document.createElement('div');
      d.innerHTML = html;
      const text = d.textContent.replace(/\s+/g, ' ').trim();
      const building = text.match(/^(?:Produced|Used) by your (.+?) farm building/i);
      return building ? building[1] : text.split(/: | · /)[0];
    }
    const sidePicture = (page) => page.classList.toggle('frx-item-side', isPhone() && opt('uses', 'sidepic'));
    function itemPage(page) {
      sidePicture(page);
      const id = Number(page.dataset.itemId) || 0;
      const img = page.querySelector('#img');
      if (!id || !img) return;
      const name = (img.querySelector(`img[data-id="${id}"]`) || {}).alt || (item(id) || {}).name || '';
      const u = itemUses(id, name, page);
      const phone = isPhone();
      const draw = (list) => list.flatMap((e) => (typeof e === 'function' ? e(phone) : e));
      u.uses = draw(u.uses);
      u.from = draw(u.from);
      needMuseum();
      const museumLine = MUSEUM_SET.has(id) && museumHas(id) === false
        ? `${gameLink('Museum')}: not in your collection yet` : '';
      const key = JSON.stringify([phone, u.does, u.uses, u.from, u.loading, u.failed, u.quiet, u.opens, u.shown, museumLine]);
      if (page.frxUsesKey === key) return;
      page.frxUsesKey = key;
      let el = page.querySelector('.frx-uses');
      if (!museumLine && (u.quiet || (u.loading && !u.does && !u.uses.length))) { if (el) el.remove(); return; }
      if (u.quiet) { u.uses = []; u.from = []; } // the page shows what it's for: only the Museum line
      const secs = [];
      if (u.does) secs.push(['does', 'What it does', [esc(u.does)]]);
      if (u.uses.length) secs.push(['uses', 'Uses', [...u.uses]]);
      else if (!u.loading && !u.failed && !u.does && !u.opens && !u.shown && !u.quiet) {
        secs.push(['uses', 'Uses', [`${phone ? 'None' : 'none'} yet: a <a class="frx-link" href="${esc(libraryHref('Collectible'))}" title="Library: items with no use yet, which may get one later">Collectible</a>`]]);
      }
      if (u.from.length) secs.push(['from', 'Where to get it', [...u.from]]);
      const more = `More: ${[libraryLink(id), buddyLink(`i/${buddySlug(name)}/`)].filter(Boolean).join(SEP)}`;
      const lines = secs.map(([sec, title, rows], i) => {
        const held = `<span class="frx-fold-count"> (${rows.length})</span>`; // how many, while it's folded
        if (!phone) {
          return `<span class="frx-uses-sec" data-frx-fold-box="uses.${sec}"><b class="frx-uses-label frx-c-muted" data-frx-fold="uses.${sec}">${title}:${held}</b> <span class="frx-fold-body">${rows.join(SEP)}</span></span>`;
        }
        const kinds = rows.map(kindOf);
        const sum = `${kinds.slice(0, SHOWN).join(', ')}${kinds.length > SHOWN ? ` and ${num(kinds.length - SHOWN)} more` : ''}`;
        const all = i === secs.length - 1 ? [...rows, more] : rows;
        const fold = `uses.phone.${sec}`;
        return `<div class="frx-uses-sec" data-frx-fold-box="${fold}"${sec === 'does' ? '' : ' data-frx-fold-phone'}>${i ? '' : `${TAG} `}<b class="frx-uses-label frx-c-muted" data-frx-fold="${fold}">${title}${held}:</b>`
          + ` <span class="frx-uses-sum" data-frx-fold="${fold}">${esc(sum)}</span><span class="frx-fold-body">${all.join(SEP)}</span></div>`;
      });
      if (museumLine) lines.push(museumLine);
      if (u.failed) {
        lines.push(`${buddyLink(`i/${buddySlug(name)}/`)} couldn't be reached; it's tried again when you open this item after an hour.`);
      }
      if (lines.length && (!phone || !secs.length)) lines.push(more);
      if (!lines.length) { if (el) el.remove(); return; } // nothing to add to what the page says
      const real = img.querySelector('.frx-food-real');
      el = placeHtml(img, 'frx-uses frx-card', real || img, real ? 'after' : 'append', phone
        ? `${secs.length ? '' : TAG}${lines.map((l) => (l.startsWith('<div') ? l : `<div class="frx-uses-line">${l}</div>`)).join('')}`
        : `${TAG} ${lines.join('<br>')}`);
      applyFolds(el);
    }
    const OUT_MOST = 2;
    function outOf(page) {
      const btn = page.querySelector('.quickcraftbtn[data-craft-disabled="1"]');
      const id = btn && Number(btn.dataset.id);
      const title = btn && btn.closest('li') && btn.closest('li').querySelector('.item-title');
      const links = title && /Out of/i.test(title.textContent) ? [...title.querySelectorAll('a[href^="item.php?id="]')].filter((a) => !a.closest('.frx-qc')) : [];
      const on = opt('uses', 'quickcraft') && links.length > 0 && links.length <= OUT_MOST;
      if (!on) { page.querySelectorAll('.frx-qc').forEach((el) => el.remove()); return; }
      invForPage(page, 'crafting what Quick Craft is out of'); // core
      const missing = links.map(hrefId);
      const lines = missing.map((x) => craftPlanHtml(x, craftPlan(x, id, missing))).filter(Boolean); // core
      placeHtml(title, 'frx-qc', title, 'append', lines.map((l) => `<div>${l}</div>`).join('')); // core
    }
    feature({
      id: 'uses',
      category: 'Items and mastery', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-uses', 'frx-qc'],
      name: 'Item Uses',
      summary: 'What an item is for and where to get it',
      description: 'On an item\'s page, what it\'s for and where to get it: what a quest or Tower artifact does once you have it (Library), the Help Requests that ask for it (yours first; completed ones only under "more"), crafts and meals, the farm buildings that use or produce it (what goes in, how often, the perks that raise it, whether it\'s on your farm), Wishing Well, Exchange Center, Locksmith, the townsfolk who love or like it, or that it\'s a Collectible (no use yet), and whether it\'s missing from your Museum (read once, then kept current), and where it drops, who sells, trades or gives it (buddy.farm, read the first time you open the item and kept a week), and for an item that comes from containers, the shops you\'ve seen selling them. Each place links to its page, details are in tooltips, and a last line links to the item\'s own Library page (when it has one) and its buddy.farm page.',
      options: [
        { key: 'quickcraft', label: 'When Quick Craft is out of one or two items: a button that crafts them right there' },
        { key: 'sidepic', label: 'On a phone: the item\'s picture smaller, beside its description' },
      ],
      css: `
        /* Quick Craft's helper: a button bigger than the usual chip, as tall as the game's CRAFT or more (Brad,
           2026-12-20: "a little larger"), 44px on a phone. */
        .frx-qc { white-space: normal; font-size: var(--frx-size-note); line-height: 1.3; }
        .frx-qc > div { margin-top: 5px; }
        .frx-qc .frx-craft-now { min-height: 32px; box-sizing: border-box; max-width: 100%; margin: 0; padding: 3px 14px; white-space: normal;
          font-size: var(--frx-size-body); font-weight: bold; }
        @media (max-width: ${PHONE_W}px) { .frx-qc .frx-craft-now { min-height: 44px; } }
        .frx-uses { margin: 8px 8px 0; text-align: center; } /* its section labels are grey (core's frx-c-muted; STYLE-GUIDE: labels and section heads) */
        .frx-uses-sum { display: none; }
        @media (max-width: ${PHONE_W}px) { /* a phone: each section one line until you tap it, then all of it joined up */
          .frx-uses { text-align: left; }
          .frx-uses .frx-uses-sec, .frx-uses .frx-uses-line { padding: 4px 0; } /* a folded line is 30px: room for a thumb */
          .frx-uses .is-folded .frx-uses-sum { display: inline; }
          .frx-uses .frx-uses-sum::before { content: none; } /* the label has the arrow */
          /* The game's picture (150px, centred, its description under it) at the side instead. */
          .frx-item-side #img { display: flow-root; padding-top: 12px; text-align: left !important; }
          .frx-item-side #img > .itemimgdisplay { float: left; width: 72px !important; height: 72px !important; margin: 0 12px 4px 12px; }
          .frx-item-side #img > .itemimgdisplay + br { display: none; }
          .frx-item-side #img > :is(.frx-uses, .frx-food-real, .frx-card) { clear: both; }
        }
      `,
      init() {
        onBuddyItem(() => pages('item').forEach(itemPage));
        onQuestsChange(() => pages('item').forEach(itemPage));
        onMuseumChange(() => pages('item').forEach(itemPage));
        onPasswordsChange(() => pages('item').forEach(itemPage)); // "already received" names the ones you've entered
        onWindowChange(() => pages('item').forEach(itemPage)); // core
        onInventoryChange(() => pages('item').forEach(outOf)); // the amounts follow your counts
      },
      scan() {
        pages('item').forEach(itemPage);
        pages('item').forEach(outOf);
      },
    });
  })();
  (() => {
    const NOT_ACTIVE = {
      mailbox: 'Eat one before you start giving gifts.',
      xfarm: 'Eat one before you start harvesting.',
      fishing: 'Eat one before you start fishing.',
      area: 'Eat one before you start exploring.',
      pets: 'Eat one before you start collecting.',
      sawmill: `Eat one to boost the sawmill for the next ${MEALS[MEAL.sawmill].lasts.replace(/^1 /, '')}.`, // lasts: Library
      market: 'Eat one before you start selling.',
      kitchen: 'Eat one before you start cooking.',
      workshop: '',
    };
    const PAGE_LABELS = {
      xfarm: 'Farm', fishing: 'Fishing', area: 'Exploring', pets: 'Pets and All Pet Items', sawmill: 'Sawmill',
      market: 'Farmers Market', kitchen: 'My Kitchen', mailbox: 'Townsfolk mailboxes', workshop: 'Workshop',
    };
    const tipName = (tip) => tip.label || itemName(tip.ids[0]);
    const tipEnd = (tip) => Math.max(...tip.ids.map(effectEnd));
    const untracked = (tip) => !!(MEALS[tip.ids[0]] || {}).actions;
    const left = countdown; // core: "3:41", "1:02:05"
    const tipsOf = (page) => (PAGE_MEALS[mealKind(page)] || []).filter((t) => !t.optional || opt('meal-reminders', 'stew'));
    const unchecked = () => Date.now() - mealsSeenAt() > MEALS_CHECKED_FOR;
    const isRunning = (t) => !!tipEnd(t) || (untracked(t) && (mealUsesLeft(t.ids[0]) || {}).left > 0);
    function summary(page) {
      const tracked = tipsOf(page).filter((t) => !t.optional);
      const running = tracked.filter(isRunning).length;
      if (!tracked.length && tipsOf(page).some((t) => t.optional && tipEnd(t))) return { tracked: 0, running: 0, state: 'is-on' };
      const state = !tracked.length ? 'is-unknown' : running === tracked.length ? 'is-on' : unchecked() ? 'is-unchecked' : 'is-off';
      return { tracked: tracked.length, running, state };
    }
    function place(bar) {
      const nav = bar.parentElement;
      const center = nav.querySelector('.center');
      bar.classList.toggle('is-live', pageShown(bar.frxPage)); // core; the button only shows on the page that's showing
      if (!nav.offsetWidth || !pageShown(bar.frxPage) || barMoving(nav)) return null; // core; hidden or sliding: the next tick looks again
      const box = nav.getBoundingClientRect();
      const placeSig = `${Math.round(box.width)}:${Math.round(box.height)}:${center ? center.textContent : ''}:${(nav.querySelector('.right') || {}).innerHTML || ''}:${!!document.querySelector('.notifications .notification-item')}`;
      if (bar.frxPlaceSig === placeSig && bar.classList.contains('is-placed')) return bar.frxPlaceRoom;
      let textRight = box.left + box.width / 2;
      if (center) {
        const range = document.createRange();
        range.selectNodeContents(center);
        const t = range.getBoundingClientRect();
        if (t.width) textRight = t.right;
      }
      const y = box.top + box.height / 2;
      let edge = box.right;
      bar.style.pointerEvents = 'none'; // look through our own button
      for (let x = box.right - 2; x > textRight; x -= 5) {
        for (const dy of [-8, 0, 8]) {
          const el = document.elementFromPoint(x, y + dy);
          if (!el || el.contains(nav) || el.matches('.left, .right') || (center && center.contains(el))) continue;
          if (el.closest('.notifications')) continue; // the game's notifications slide over the top bar for a while
          const r = el.getBoundingClientRect();
          if (r.width > box.width * 0.5) continue; // a background, not a button
          edge = Math.min(edge, r.left);
        }
      }
      bar.style.pointerEvents = '';
      const right = `${Math.round(box.right - edge + 6)}px`;
      if (bar.style.right !== right) bar.style.right = right;
      bar.classList.add('is-placed');
      bar.frxPlaceSig = placeSig;
      bar.frxPlaceRoom = edge - 6 - (textRight + 6);
      return bar.frxPlaceRoom;
    }
    const fillTimes = (root) => root.querySelectorAll('[data-frx-end]').forEach((el) => { el.textContent = left(Number(el.dataset.frxEnd)); });
    function wideLabels(page, s) {
      const tips = tipsOf(page);
      if (!tips.length) return [];
      const state = (t) => (isRunning(t) ? 'is-on' : t.optional || unchecked() ? '' : 'is-off');
      const says = (t) => { const e = tipEnd(t); return isRunning(t) ? (e ? `running until ${clockText(e)}` : 'running') : unchecked() ? 'not checked' : t.optional ? 'optional, not running' : 'not eaten'; };
      const pips = `<span class="frx-meal-pips">${tips.map((t) => `<span class="frx-meal-pip ${state(t)}" title="${esc(`${tipName(t)}: ${says(t)}`)}"></span>`).join('')}</span>`;
      const btn = (words) => `<a href="javascript:;" class="frx-meal-btn frx-meal-wide ${s.state}"><span>Food</span>${pips}${words ? `<span>${words}</span>` : ''}</a>`;
      const tracked = tips.filter((t) => !t.optional);
      const running = tips.filter(isRunning);
      const missing = tracked.filter((t) => !isRunning(t));
      const ends = running.map(tipEnd).filter(Boolean);
      const time = ends.length ? ` · <b class="is-on"><span data-frx-end="${Math.min(...ends)}"></span></b> left` : '';
      if (s.state === 'is-unchecked') return [btn('<b>not checked</b>'), btn('')];
      const out = [];
      if (missing.length) {
        const also = running.length ? ` · ${num(running.length)} running${time.replace(' · ', ', ')}` : '';
        const shortName = (t) => (t.ids.length > 1 && sharedWords(t.ids.map(itemName))) || tipName(t); // core
        out.push(btn(`${esc(andList(missing.map(shortName)))} <b class="is-off">not eaten</b>${also}`)); // core: andList
        out.push(btn(`<b class="is-off">${num(missing.length)} not eaten</b>${also}`));
        out.push(btn(`<b class="is-off">${num(missing.length)} not eaten</b>`));
      } else if (running.length) {
        out.push(btn(`${running.length === 1 ? esc(tipName(running[0])) : `all ${num(running.length)}`} running${time}`));
        out.push(btn(time ? time.replace(' · ', '') : 'running'));
      }
      out.push(btn(''));
      return out;
    }
    function render(page) {
      const nav = navbarOf(page);
      const bar = nav && nav.querySelector('.frx-meal-bar');
      if (!bar) return;
      const s = summary(page);
      const count = s.state === 'is-unchecked' ? '?' : s.tracked ? `${s.running}/${s.tracked}` : '';
      const n = count ? `<b class="frx-meal-count">${count}</b>` : '';
      const full = `<a href="javascript:;" class="frx-meal-btn ${s.state}"><span class="frx-meal-dot"></span>Food${n ? ` ${n}` : ''}</a>`;
      const short = `<a href="javascript:;" class="frx-meal-btn ${s.state}"><span class="frx-meal-dot"></span>${n || 'Food'}</a>`;
      const dot = `<a href="javascript:;" class="frx-meal-btn is-dot ${s.state}" title="Food${count ? ` ${count}` : ''}"><span class="frx-meal-dot"></span></a>`;
      const set = (html) => { setHtml(bar, html); fillTimes(bar); };
      const dotOnly = !opt('meal-reminders', 'label');
      const room = place(bar);
      if (room === null) { if (bar.frxHtml === undefined) set(dotOnly ? dot : full); return; } // hidden or sliding: measure later
      const wide = dotOnly || isPhone() ? [] : wideLabels(page, s); // core: isPhone
      const fit = `${s.state}|${count}|${dotOnly}|${Math.round(room)}|${wide.join('').replace(/data-frx-end="\d+"/g, '')}`;
      if (bar.frxFit !== fit) {
        bar.frxFit = fit;
        const tries = dotOnly ? [dot] : [...wide, full, short, dot];
        for (const html of tries) { set(html); if (bar.offsetWidth <= room) break; }
        bar.classList.toggle('is-below', bar.offsetWidth > room);
      }
      if (mealPop && mealPop.frxPage === page) fillPop(page); // keep an open list up to date
    }
    const renderAll = () => MEAL_PAGES.forEach((name) => pages(name).forEach(render));
    function tick() {
      document.querySelectorAll('[data-frx-end]').forEach((el) => { el.textContent = left(Number(el.dataset.frxEnd)); });
      renderAll();
      openPinned(); // a pinned list comes up once the page's button is in place
      return !!document.querySelector('.frx-meal-bar');
    }
    function addBar(page) {
      if (!opt('meal-reminders', `page.${mealKind(page)}`)) return;
      const tips = tipsOf(page);
      if (!tips.some((t) => !t.when || t.when(page))) return;
      const nav = navbarOf(page);
      if (!nav || !nav.querySelector('.right') || nav.querySelector('.frx-meal-bar')) return;
      const bar = document.createElement('span');
      bar.className = 'frx-meal-bar';
      bar.frxPage = page;
      nav.appendChild(bar);
      render(page);
      refreshEffects().then(() => render(page)); // reads Home only if meals have never been looked at (core)
    }
    const canQuickEat = () => opt('meal-reminders', 'eat') && hasPerk('Quick Meals') === true;
    const readQuickList = (page) => (canQuickEat() ? readQuickMeals(tipsOf(page).some(untracked)) : Promise.resolve());
    function eatButtons(tip) {
      if (!canQuickEat()) return '';
      const { meals } = quickMealsNow();
      const have = tip.ids.map((id) => meals[id]).filter((m) => m && Number(m.onhand) > 0);
      return have.map((m) => `<a href="javascript:;" class="frx-chip frx-act frx-meal-eat" data-frx-eat="${esc(m.id)}"
        >${esc(have.length > 1 ? `Eat ${m.name.split(' ')[0]}` : 'Eat')} · <b>${num(m.onhand)}</b></a>`).join('');
    }
    function haveOf(tip) {
      const { meals } = quickMealsNow();
      const counts = tip.ids.map((id) => (meals[id] ? Number(meals[id].onhand) : invCount(id))).filter((n) => n !== undefined && !Number.isNaN(n));
      return counts.length ? counts.reduce((a, b) => a + b, 0) : undefined;
    }
    let mealPop = null; // the open list (not core's tooltip box, pop)
    function closePop() { if (mealPop) { mealPop.remove(); mealPop = null; } }
    const pinned = () => !!store.get('meals.pinned', false);
    const shownBar = () => [...document.querySelectorAll('.frx-meal-bar.is-placed')].find((b) => pageShown(b.frxPage) && b.getClientRects().length); // core
    function closeLeft() {
      const bar = shownBar();
      if (mealPop && !(bar && bar.frxPage === mealPop.frxPage)) closePop();
    }
    function openPinned() {
      closeLeft();
      if (!pinned() || mealPop) return;
      const bar = shownBar();
      const btn = bar && bar.querySelector('.frx-meal-btn');
      if (btn) openPop(btn);
    }
    function row(tip, compact) {
      const meal = MEALS[tip.ids[0]] || { effect: '', full: [] };
      const end = tipEnd(tip);
      const uses = untracked(tip) ? mealUsesLeft(tip.ids[0]) : undefined;
      const status = end
        ? `<span class="frx-meal-on"><span data-frx-end="${end}"></span> left</span>` // the countdown is filled in after
        : uses && uses.left > 0
          ? `<span class="frx-meal-on">${num(uses.left)} uses left</span>` // the game's own count (core: mealUsesLeft)
          : unchecked() ? '<span class="frx-meal-unknown">Not checked</span>'
            : tip.optional ? `<span class="frx-meal-unknown">${tipHtml('Optional', 'Only worth it when you\'re pushing an item\'s mastery.')} · not running</span>`
              : '<span class="frx-meal-off">Not eaten</span>';
      const eat = eatButtons(tip); // also while it's running: more of it can be eaten
      const have = eat ? undefined : haveOf(tip);
      const name = !tip.label && item(tip.ids[0]) ? itemLink(tip.ids[0]) : esc(tipName(tip));
      return `<div class="frx-meal-row frx-info-host"><div><div class="frx-meal-name">${name}${meal.full.length ? infoButton() : ''}</div>`
        + `${compact ? '' : `<div class="frx-meal-effect">${esc(mealShort(meal))}</div>`}${meal.full.length ? infoBlock(meal.full, meal.library) : ''}</div>`
        + `<div class="frx-meal-side">${status}${eat ? `<div class="frx-meal-eats">${eat}</div>`
          : have !== undefined ? `<div class="frx-meal-have">Have <b>${num(have)}</b></div>` : ''}</div></div>`;
    }
    function fillPop(page) {
      const s = summary(page);
      const optionalOnly = !s.tracked && s.state !== 'is-on' && tipsOf(page).length && tipsOf(page).every((t) => t.optional);
      const head = optionalOnly ? '<div class="frx-meal-head">No meal needed here. Optional:</div>'
        : s.state === 'is-on' ? '<div class="frx-meal-head frx-meal-on">Your meals are running</div>'
        : s.state === 'is-off' ? `<div class="frx-meal-head"><b class="frx-meal-off">${s.tracked - s.running} not eaten.</b>${pinned() ? '' : ` ${esc(NOT_ACTIVE[mealKind(page)] || '')}`}</div>`
          : s.state === 'is-unchecked'
            ? `<div class="frx-meal-head"><span class="frx-meal-unknown">Not checked since ${esc(when(mealsSeenAt()))}.</span>
                Open ${gameLink('Home')} or <a href="javascript:;" class="frx-meal-quick frx-link">Quick Meals</a> to check.</div>`
            : '';
      const here = new Set(tipsOf(page).flatMap((t) => t.ids));
      const others = effectTimes().filter(([id, at]) => at > Date.now() && !here.has(id)).sort((a, b) => a[1] - b[1]);
      const also = others.length ? `<div class="frx-meal-head frx-meal-also">Also running</div>${others.map(([id, at]) => `<div class="frx-meal-row">
        <div class="frx-meal-name">${item(id) ? itemLink(id) : esc(itemName(id))}</div><div class="frx-meal-side"><span class="frx-meal-on"><span data-frx-end="${at}"></span> left</span></div></div>`).join('')}` : '';
      const pin = `<a href="javascript:;" class="frx-meal-pin${pinned() ? ' is-on' : ''}" title="${pinned() ? 'Pinned open: tap to let it close again' : 'Pin this list open'}"><i class="fa-solid fa-thumbtack"></i></a>`;
      const html = `<div class="frx-meal-top"><span>${TAG} Food</span>${pin}</div>${head}${tipsOf(page).map((t) => row(t, pinned())).join('')}${also}`;
      mealPop.classList.toggle('is-compact', pinned());
      setHtml(mealPop, html);
      mealPop.querySelectorAll('[data-frx-end]').forEach((el) => { el.textContent = left(Number(el.dataset.frxEnd)); });
    }
    function openPop(btn) {
      closePop();
      const page = btn.closest('.frx-meal-bar').frxPage;
      mealPop = document.createElement('div');
      mealPop.className = 'frx-meal-pop';
      mealPop.frxPage = page;
      fillPop(page);
      document.body.appendChild(mealPop);
      readQuickList(page).then(() => { if (mealPop && mealPop.frxPage === page) { fillPop(page); placePop(); } });
      placePop();
    }
    function placePop() {
      const bar = mealPop && navbarOf(mealPop.frxPage) && navbarOf(mealPop.frxPage).querySelector('.frx-meal-bar');
      const btn = bar && bar.querySelector('.frx-meal-btn');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      mealPop.style.top = `${r.bottom + 6}px`;
      mealPop.style.left = `${leftInWindow(r.right - mealPop.offsetWidth, mealPop.offsetWidth)}px`; // core
    }
    function remind() {
      const how = remindHow(opt('meal-reminders', 'remind')); // core
      setReminders(effectTimes().filter(([, at]) => at > Date.now() - 60000).map(([id, at]) => ({ key: `meal:${id}:${at}`, at, title: `${itemName(id)} ran out`,
        body: `Your ${itemName(id)} has run out.`, page: 'index.php', how, feature: 'meal-reminders' })), 'meal-reminders'); // core
    }
    feature({
      id: 'meal-reminders',
      measures: true, // finds its room in the top bar (core: runs after the features that draw)
      category: 'Kitchen and meals', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-meal'],
      name: 'Meal Reminders',
      summary: 'A "Food" button where a meal helps',
      description: 'On pages where a meal helps (farm, fishing, exploring, pets, sawmill, market, kitchen, Workshop, townsfolk mailboxes), adds a "Food" button next to the page title: green when your meals are running, orange when one isn\'t. On a wide screen it also shows a dot per meal and names what isn\'t eaten. Tap it for the list, which also shows every other meal that\'s running; its pin keeps it open. With the Quick Meals perk, you can eat from the list too. A reminder when a running meal runs out, if you choose one (in the game, a system notification, a voice); it opens Home and makes no requests to the game.',
      options: [
        ...Object.entries(PAGE_LABELS).map(([key, label]) => ({ key: `page.${key}`, label, group: 'Show it on' })),
        { key: 'stew', label: `${item(MEAL.stew).name} (${MEALS[MEAL.stew].short}) in the list on the farm, fishing and the Workshop; it never turns the button orange` },
        { key: 'label', label: 'Show the word "Food" and the count (off: just the coloured dot)' },
        { key: 'eat', label: 'Eat buttons in the list, if you own the Quick Meals perk (you pick how many, then confirm)' },
        { key: 'remind', label: 'Reminder: a meal ran out', remind: 'A meal ran out', choices: REMIND_HOW, default: 'off' },
      ],
      css: `
        .frx-meal-bar { position: absolute; top: 50%; transform: translateY(-50%); z-index: 2; }
        .frx-meal-bar:not(.is-placed) { visibility: hidden; }
        /* Only on the page that's showing (is-live, from core's pageShown; the top bar's own classes can't be trusted);
           a top bar that's sliding away or in the background hides it at once. */
        .frx-meal-bar:not(.is-live), .navbar-inner.navbar-on-left > .frx-meal-bar, .navbar-inner.navbar-on-right > .frx-meal-bar { display: none; }
        .frx-meal-btn.is-dot { padding: 4px; }
        .frx-meal-btn.is-dot .frx-meal-dot { width: 10px; height: 10px; }
        .frx-meal-bar.is-below { top: 100%; transform: none; margin-top: 3px; }
        /* A Toolkit chip with the Toolkit's violet border; only the dot and the count carry the state. */
        .frx-meal-btn { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; padding: 0 8px; border-radius: 10px;
          font-size: var(--frx-size-note); font-weight: normal; line-height: 22px; background: var(--frx-surface); border: 1px solid var(--frx-tag-border);
          color: var(--frx-text) !important; text-decoration: none; }
        .frx-meal-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--frx-dot-off); flex: none; }
        .frx-meal-count { color: var(--frx-muted); }
        .frx-meal-btn.is-on .frx-meal-count { color: var(--frx-good); }
        .frx-meal-btn.is-on .frx-meal-dot { background: var(--frx-good); }
        .frx-meal-btn.is-off .frx-meal-count { color: var(--frx-warn); }
        .frx-meal-btn.is-off .frx-meal-dot { background: var(--frx-warn); }
        /* The Toolkit's colours (Brad, 2026-11-22: option 4): violet frame and header, violet Eat chips, indigo names. */
        .frx-meal-pop { position: fixed; z-index: 100000; width: 300px; max-width: calc(100vw - 16px); font-size: var(--frx-size-body); line-height: 1.35;
          background: var(--frx-surface-2); color: var(--frx-text); border: 1px solid var(--frx-tag-border); border-radius: 8px;
          box-shadow: 0 4px 14px var(--frx-shadow); overflow: hidden; }
        /* The wide button (wideLabels): "Food", a dot per meal, then words. */
        .frx-meal-pips { display: inline-flex; gap: 3px; }
        .frx-meal-pip { width: 8px; height: 8px; border-radius: 50%; background: var(--frx-dot-off); flex: none; }
        .frx-meal-pip.is-on { background: var(--frx-good); }
        .frx-meal-pip.is-off { background: var(--frx-warn); }
        .frx-meal-btn b.is-on { color: var(--frx-good); }
        .frx-meal-btn b.is-off { color: var(--frx-warn); }
        /* The list's own top line: the Toolkit tag and the pin. */
        .frx-meal-top { display: flex; align-items: center; justify-content: space-between; padding: 6px 10px 0; font-size: var(--frx-size-note); }
        .frx-meal-pin { padding: 2px 6px; color: var(--frx-muted) !important; }
        .frx-meal-pin.is-on { color: var(--frx-tag) !important; }
        .frx-meal-also { border-top: 1px solid var(--frx-tag-border); }
        .frx-meal-head { padding: 8px 10px; font-size: var(--frx-size-note); border-bottom: 1px solid var(--frx-tag-border); background: var(--frx-tag-bg); }
        .frx-meal-pop .frx-meal-eat { border-color: var(--frx-tag-border); }
        .frx-meal-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 7px 10px; }
        .frx-meal-row + .frx-meal-row { border-top: 1px solid var(--frx-border-soft); }
        .frx-meal-name { color: var(--frx-strong); }
        .frx-meal-effect { font-size: var(--frx-size-note); color: var(--frx-text); } /* what the meal does: real info */
        .frx-meal-side { flex: none; text-align: right; font-size: var(--frx-size-note); }
        .frx-meal-eats { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 4px; margin-top: 4px; max-width: 150px; }
        .frx-meal-eat { margin: 0; font-size: var(--frx-size-note); } /* core's action chip: "Eat · 461" */
        .frx-meal-have { margin-top: 4px; color: var(--frx-text); }
        /* Pinned open: one line per meal (no effect text), only as wide as it needs. */
        .frx-meal-pop.is-compact { width: auto; min-width: 200px; }
        .frx-meal-pop.is-compact .frx-meal-row { padding: 4px 10px; }
        .frx-meal-pop.is-compact .frx-meal-head { padding: 5px 10px; }
        .frx-meal-pop.is-compact .frx-meal-side { display: flex; align-items: center; gap: 8px; }
        .frx-meal-pop.is-compact .frx-meal-eats, .frx-meal-pop.is-compact .frx-meal-have { margin-top: 0; }
        .frx-meal-on { color: var(--frx-good); font-weight: bold; }
        .frx-meal-off { color: var(--frx-warn); font-weight: bold; }
        .frx-meal-unknown { color: var(--frx-faint); }
      `,
      init() {
        document.addEventListener('click', (e) => {
          const btn = e.target.closest && e.target.closest('.frx-meal-btn');
          if (btn) {
            e.preventDefault();
            const same = mealPop && mealPop.frxPage === btn.closest('.frx-meal-bar').frxPage;
            if (same && pinned()) return; // pinned: it stays
            if (same) closePop(); else openPop(btn);
            return;
          }
          if (e.target.closest && e.target.closest('.frx-meal-pin')) {
            e.preventDefault();
            e.stopPropagation();
            store.set('meals.pinned', !pinned());
            if (mealPop) { fillPop(mealPop.frxPage); placePop(); }
            return;
          }
          if (e.target.closest && e.target.closest('.frx-meal-quick')) {
            e.preventDefault();
            closePop();
            const meals = document.querySelector('#mealsbtn');
            if (meals) meals.click();
            return;
          }
          const eat = e.target.closest && e.target.closest('.frx-meal-eat[data-frx-eat]');
          if (eat) {
            e.preventDefault();
            const m = quickMealsNow().meals[eat.dataset.frxEat];
            if (!pinned()) closePop();
            if (m) eatBox(m); // core
            return;
          }
          if (e.target.closest && e.target.closest('.frx-box-dim')) return; // a tap in the box isn't a tap beside the list
          if (!pinned() && !(e.target.closest && e.target.closest('.frx-meal-pop'))) closePop();
        }, true);
        onEffectsChange(() => { renderAll(); remind(); }); // a meal started or ran out
        onGameSelect('select[data-frx-opt="meal-reminders.remind"]', () => setTimeout(remind, 0)); // core
        remind();
        onWindowChange(() => { closePop(); renderAll(); openPinned(); }); // core (already once a frame)
      },
      scan() {
        MEAL_PAGES.forEach((name) => pages(name).forEach(addBar));
        document.querySelectorAll('.frx-meal-bar').forEach((b) => b.classList.toggle('is-live', pageShown(b.frxPage))); // core
        if (document.querySelector('.frx-meal-bar')) onTick(tick); // core: once a second while a Food button is there
        openPinned(); // also closes the list of a page that's been left
      },
    });
  })();
  (() => {
    const chip = chipHtml;
    const range = amountText;
    const chosen = new Set(); // filters: 'gold' or item ids (strings)
    function rowsOf(page) {
      return [...page.querySelectorAll('.list-block li .item-content')].map((el) => {
        const btn = el.querySelector('.openbtn[data-id], [data-id]');
        const qty = el.querySelector('.item-title strong span');
        const box = el.querySelector('input.qty');
        return {
          el,
          li: el.closest('li'),
          id: btn ? Number(btn.dataset.id) : 0,
          qty: qty ? toCount(qty.textContent) || 1 : 1,
          amt: box ? Math.max(1, toCount(box.value) || 1) : 1,
        };
      }).filter((r) => r.id);
    }
    const valuableFirst = (rows) => [...rows].sort((x, y) => (VALUABLE.includes(y[0]) ? 1 : 0) - (VALUABLE.includes(x[0]) ? 1 : 0));
    function chipLabel(iid, amount, after = '') {
      const name = item(iid).name;
      const have = invCount(iid) !== undefined && invState().cap ? ` · You have ${num(invCount(iid))} / ${num(invState().cap)}` : '';
      return `<span title="${esc(name + have)}">${amount} ${after ? `→ ${after}` : `<span class="frx-ls-nm">${esc(name)}</span>`}</span>`;
    }
    const AC = ITEM_BY_NAME['Ancient Coin'];
    function line(id, qty, have, over) {
      const [gold, grab, , rows] = CONTAINERS[id];
      if (gold && !rows.length && item(id).name === `${num(gold * qty)} Gold`) return '';
      const parts = [];
      if (gold) parts.push(goldChip(`${num(gold * qty)} Gold`)); // core: links to Gold's page
      const sure = grab ? [] : valuableFirst(rows);
      for (const [iid, a, b] of sure) {
        const after = iid === AC && a === b ? afterHtml(iid, b * qty) : '';
        parts.push(itemChip(iid, chipLabel(iid, range(a * qty, b * qty), after), capClass(iid, b * qty).trim())); // core: links to its page
      }
      const count = over ? `<b class="frx-ls-over" title="You have ${num(have)}">${num(qty)}</b>` : `<b>${num(qty)}</b>`;
      const lead = qty > 1 || over ? `${count} <span class="frx-lead">${qty === 1 ? 'gives' : 'give'}</span>` : '<span class="frx-lead">Gives</span>';
      let html = parts.length ? `${lead} ${parts.join('')}` : '';
      if (grab && rows.length && opt('locksmith', 'grab')) {
        const list = valuableFirst(rows);
        const many = qty > 1 || over;
        const maybe = list.map(([iid, a, b]) => itemChip(iid, chipLabel(iid, many ? num(b * qty) : range(a, b)), `is-maybe${capClass(iid, b * qty)}`)).join(''); // core
        const what = many ? 'random picks, up to' : 'one of';
        html += html ? `<br><span class="frx-lead">and</span> ${what} ${maybe}`
          : `${many ? `${count} <span class="frx-lead">give</span> ${what}` : `<span class="frx-lead">Gives</span> ${what}`} ${maybe}`;
      }
      return html;
    }
    const trackedNames = VALUABLE.map((iid) => item(iid).name);
    const TRACKED = andList(trackedNames);
    function applyFilter(page) {
      for (const r of rowsOf(page)) {
        const c = CONTAINERS[r.id];
        const match = !chosen.size || (c && [...chosen].some((k) => (k === 'gold' ? c[0] > 0 : c[3].some(([iid]) => String(iid) === k))));
        r.li.classList.toggle('frx-ls-hidden', !match);
      }
      page.querySelectorAll('.frx-ls-total').forEach((el) => el.classList.toggle('is-on', chosen.has(el.dataset.frxKey)));
      const clear = page.querySelector('.frx-ls-clear');
      if (clear) clear.hidden = !chosen.size;
    }
    function summary(page, rows) {
      const seen = new Set();
      let gold = 0;
      const sure = {};  // item id -> [min, max]
      const maybe = new Set();
      for (const r of rows) {
        const c = CONTAINERS[r.id];
        if (!c || seen.has(r.id)) continue; // favourites show a container twice
        seen.add(r.id);
        gold += c[0] * r.qty;
        for (const [iid, a, b] of c[3]) {
          if (c[1]) { maybe.add(iid); continue; }
          sure[iid] = sure[iid] || [0, 0];
          sure[iid][0] += a * r.qty;
          sure[iid][1] += b * r.qty;
        }
      }
      const total = (key, img, text, cls = '') => chipHtml(img, text, `frx-toggle frx-ls-total ${cls}`, 'javascript:;').replace('<a ', `<a data-frx-key="${key}" `);
      const totals = [];
      if (gold) totals.push(total('gold', GOLD_IMG, `${num(gold)} Gold`));
      for (const iid of VALUABLE) if (sure[iid]) totals.push(total(iid, item(iid).img, `${range(...sure[iid])} ${esc(item(iid).name)}`));
      const maybes = VALUABLE.filter((iid) => opt('locksmith', 'grab') && maybe.has(iid) && !sure[iid])
        .map((iid) => total(iid, item(iid).img, esc(item(iid).name), 'is-maybe'));
      if (!totals.length && !maybes.length) {
        return rows.length ? `<div class="frx-card frx-ls-summary">${TAG} None of your containers here
          give Gold or valuable items (${TRACKED}). What each one gives is under its name.</div>` : '';
      }
      return `<div class="frx-card frx-ls-summary">
        <div class="frx-ls-head">${TAG} Opening all your containers gives</div>
        <div class="frx-ls-totals">${totals.join('') || '<span class="frx-lead">Nothing certain</span>'}</div>
        ${maybes.length ? `<div class="frx-ls-head">Grab bags can also give</div><div class="frx-ls-totals">${maybes.join('')}</div>` : ''}
        <div class="frx-sub">Tap a total to show only the containers that give it. <a href="javascript:;" class="frx-ls-clear frx-link" hidden>Show all</a></div>
      </div>`;
    }
    function roomHtml(r, max) {
      const each = {};
      for (const [iid, , b] of (CONTAINERS[r.id] || [0, 0, 0, []])[3]) each[iid] = (each[iid] || 0) + b;
      const rooms = Object.entries(each).map(([iid, b]) => [Number(iid), capRoom(Number(iid), b)]); // core
      if (!rooms.length || rooms.some(([, n]) => n === undefined)) return '';
      const n = Math.min(max, ...rooms.map(([, k]) => k));
      const first = rooms.filter(([, k]) => k <= n).map(([iid]) => item(iid).name);
      const tip = n ? `The most you can open with nothing going over your cap${first.length ? `. Full first:\n${tipList(first)}` : ''}`
        : `Opening even one could go over your cap:\n${tipList(first)}`;
      return n ? `<a href="javascript:;" class="frx-chip frx-act" data-frx-ls-room="${n}" data-frx-ls-id="${r.id}" title="${esc(tip)}">Under cap (${num(n)})</a>`
        : `<span class="frx-chip is-max" title="${esc(tip)}">Under cap (0)</span>`;
    }
    const plusAtMax = new Set();
    function rowLines(rows) {
      const drawn = [];
      for (const r of rows) {
        const over = r.amt > r.qty || plusAtMax.has(r.id);
        const sig = `${r.qty}:${r.amt}:${over}`;
        if (r.el.frxLsSig === sig) continue;
        r.el.frxLsSig = sig;
        const maxBtn = r.el.querySelector('.lsmaxqty');
        if (maxBtn) placeHtml(r.el, 'frx-ls-room', maxBtn, 'after', opt('locksmith', 'room') ? roomHtml(r, toCount(maxBtn.dataset.max) || r.qty) : '', 'span'); // core
        const html = CONTAINERS[r.id] && opt('locksmith', 'lines') ? line(r.id, r.amt, r.qty, over) : '';
        const div = rowLine(r.el, 'frx-ls-line', html || '');
        if (div) drawn.push(div);
      }
      placeChips(drawn);
    }
    const placeChips = (divs) => {
      const cols = chipColumnsAll(divs);
      divs.forEach((div) => { if (!cols.get(div)) fitLine(div); });
    };
    function fitLine(div) {
      div.classList.remove('is-compact');
      const want = div.querySelectorAll('br').length + 1;
      const tops = [...div.querySelectorAll('.frx-chip')].map((c) => c.offsetTop).sort((a, b) => a - b);
      const rows = tops.reduce((n, t, i) => (i && t - tops[i - 1] > 8 ? n + 1 : n), tops.length ? 1 : 0);
      if (rows > want) div.classList.add('is-compact');
    }
    function watchAmounts() {
      const onPage = (t) => t.closest && t.closest('.page[data-page="locksmith"]');
      const later = () => setTimeout(() => pages('locksmith').forEach((p) => rowLines(rowsOf(p))));
      onAmountChange((e) => {
        if (e.type !== 'click') {
          if (!e.target.matches('input.qty') || !onPage(e.target)) return;
          plusAtMax.delete(Number(e.target.dataset.id));
          later();
          return;
        }
        const btn = e.target.closest('.mqty, .pqty, .lsmaxqty');
        const page = btn && onPage(btn);
        if (!page) return;
        const id = Number(btn.dataset.id);
        const box = page.querySelector(`input.lsqty${id}`);
        if (btn.matches('.pqty') && box && toCount(box.value) >= Number(btn.dataset.max)) plusAtMax.add(id);
        else plusAtMax.delete(id);
        later();
      });
    }
    function enhance(page) {
      if (page.frxLsSig === undefined) plusAtMax.clear(); // a fresh page (the game reloads it after opening): boxes at 1
      const rows = rowsOf(page);
      if ((opt('locksmith', 'lines') || opt('locksmith', 'room')) && rows.some((r) => CONTAINERS[r.id])) invForPage(page, 'Locksmith opened');
      rowLines(rows);
      const sig = rows.map((r) => `${r.id}:${r.qty}`).join(',');
      if (page.frxLsSig === sig) return;
      page.frxLsSig = sig;
      page.querySelectorAll('.frx-ls-summary').forEach((el) => el.remove());
      const html = opt('locksmith', 'totals') ? summary(page, rows) : '';
      const firstTitle = page.querySelector('.content-block-title');
      if (html && firstTitle) {
        firstTitle.insertAdjacentHTML('beforebegin', html);
        page.querySelector('.frx-ls-summary').addEventListener('click', (e) => {
          const t = e.target.closest('.frx-ls-total');
          if (t) { const k = t.dataset.frxKey; if (chosen.has(k)) chosen.delete(k); else chosen.add(k); }
          else if (e.target.closest('.frx-ls-clear')) chosen.clear();
          else return;
          applyFilter(page);
        });
      }
      applyFilter(page);
    }
    function itemPage(page) {
      const title = titleBlock(page, /^\s*Item Contents\s*$/i);
      const card = underTitle(title, '.card'); // core
      const list = underTitle(title, '.list-block');
      if (!card || !list || /gives one of/i.test(card.textContent)) return;
      const qty = onHandOf(page) || 0; // core: the page's own "N on hand"
      const sig = `${qty}:${list.querySelectorAll('li').length}`;
      if (page.frxLsItemSig === sig) return;
      page.frxLsItemSig = sig;
      const chips = qty < 2 ? [] : [...list.querySelectorAll('li')].map((li) => {
        const name = rowName(li); // core
        const img = li.querySelector('.item-media img');
        const m = ((li.querySelector('.item-after') || {}).textContent || '').match(/([\d,]+)(?:\s*[-–]\s*([\d,]+))?/);
        if (!name || !m) return '';
        const a = toCount(m[1]);
        const b = m[2] ? toCount(m[2]) : a;
        const text = `${range(a * qty, b * qty)} ${esc(name.trim())}`;
        const iid = hrefId(li.querySelector('a[href*="item.php?id="]')) || ITEM_BY_NAME[name.trim()];
        if (iid) return itemChip(iid, text); // core: links to its page
        return /^gold$/i.test(name.trim()) ? goldChip(text) : chip(img ? img.getAttribute('src') : GOLD_IMG, text);
      }).filter(Boolean);
      placeHtml(page, 'frx-ls-item', card, 'after', chips.length // core; '' removes it
        ? `${TAG} <span class="frx-lead">All</span> <b>${num(qty)}</b> <span class="frx-lead">give</span> ${chips.join('')}` : '');
    }
    function shopLine(id) {
      const fp = fleaPricesNow();
      const w = containerWorth(id, { ...FLEA_GOLD, ...fp.p });
      let worth = '';
      const tip = fp.at ? `Prices read ${when(fp.at)}; items not up right now at buddy.farm's price` : 'buddy.farm\'s prices';
      if (w && w.priced) worth = `At ${gameLink('Flea Market', tip)} prices: ${worthText(w, 'it')}.`;
      else if (w) worth = `The ${gameLink('Flea Market', tip)} ${worthText(w, 'it')}.`;
      return `${containerInside(id)}${worth ? `<div class="frx-ls-shop-worth">${worth}</div>` : ''}`;
    }
    function shopPage(page) {
      if (page.dataset.page === 'flea') return;
      for (const [li, id] of shopRows(page)) rowLine(li, 'frx-ls-shop', (CONTAINERS[id] || CONTAINER_TEXT[id]) && opt('locksmith', 'shops') ? shopLine(id) : '');
    }
    feature({
      id: 'locksmith',
      category: 'Town', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-ls'],
      name: 'Locksmith Rewards',
      summary: 'What your containers give',
      description: `On the Locksmith, shows what each of your containers gives (Ancient Coins with where opening leaves you against your cap), with totals of the Gold and valuable items (${TRACKED}) at the top. Tap a total to show only the containers that give it. A container's item page says what all of yours give. In shops, a container on sale says what's inside and what that's worth at Flea Market prices.`,
      options: [
        { key: 'totals', label: 'Totals at the top (tap one to filter the list)' },
        { key: 'lines', label: 'A line under each container saying what the amount in its box gives (red when it\'s more than you have)' },
        { key: 'grab', label: 'What grab bags can give (one random pick per bag; for several, the most of each item they could give)' },
        { key: 'room', label: 'An "Under cap" button after +MAX: fills in the most you can open with nothing going over your cap' },
        { key: 'itempage', label: 'On a container\'s item page: what all of yours give' },
        { key: 'shops', label: 'In shops: what a container on sale holds, and its worth at Flea Market prices (the Flea Market has its own)' },
      ],
      css: `
        /* Inside the game's item title, which doesn't wrap: the line does, so its chips never run off the screen. */
        .frx-ls-line { line-height: 1.9; } /* core's rowLine, with room for chips */
        /* Room between "Gives" ("Gives one of") and the first item (Brad, 2026-12-01). */
        .frx-ls-line > a.frx-chip:first-of-type { margin-left: 6px; }
        .frx-ls-line.is-compact .frx-ls-nm { display: none; } /* fitLine(): names in the tooltips */
        .frx-ls-summary { margin: 0 0 10px; } /* sits inside the game's content block, which has the side margins */
        .frx-ls-head { color: var(--frx-strong); font-weight: bold; font-size: var(--frx-size-body); margin: 0 0 6px; }
        .frx-ls-head + .frx-ls-totals + .frx-ls-head { margin-top: 10px; }
        .frx-ls-totals { line-height: 2; }
        .frx-ls-total { font-size: var(--frx-size-note); } /* a tap-to-filter chip: core's frx-toggle look when chosen */
        .frx-ls-clear { margin-left: 6px; }
        li.frx-ls-hidden { display: none !important; }
        .frx-ls-over { color: var(--frx-bad); } /* more than you have */
        .frx-ls-item { margin: 0 15px 8px; font-size: var(--frx-size-note); line-height: 1.9; color: var(--frx-text); }
        .frx-ls-room { margin-left: 6px; white-space: nowrap; }
        /* "Under cap (0)" isn't a button, but as tall as the ones that are (core's 30px on a phone). */
        @media (max-width: ${PHONE_W}px) { .frx-ls-room .frx-chip { min-height: 30px; } }
        .frx-ls-shop { line-height: 1.9; } /* core's rowLine, with room for chips */
        .frx-ls-shop-worth { line-height: 1.45; }
      `,
      init() {
        watchAmounts();
        onTapped('[data-frx-ls-room]', (b) => fillAmount(b.closest('.page').querySelectorAll(`input.lsqty${b.dataset.frxLsId}`), b.dataset.frxLsRoom)); // core
        onInventoryChange(() => pages('locksmith').forEach((p) => {
          p.querySelectorAll('.item-content').forEach((el) => { el.frxLsSig = ''; });
          rowLines(rowsOf(p));
        }));
        onWindowChange(() => placeChips([...document.querySelectorAll('.page[data-page="locksmith"] .frx-ls-line')])); // core
      },
      scan() {
        pages('locksmith').forEach(enhance);
        if (opt('locksmith', 'itempage')) pages('item').forEach(itemPage);
        document.querySelectorAll('.page[data-page]').forEach(shopPage);
      },
    });
  })();
  (() => {
    const boost = cropBoost;
    const growTime = cropGrowTime;
    const speedText = cropSpeedText;
    function markOptions(select) {
      const cap = invState().cap;
      const rows = [];
      for (const o of select.options) {
        const seed = seedOf(o);
        if (!seed) continue;
        if (o.dataset.frxText === undefined) o.dataset.frxText = o.textContent;
        const have = opt('crops', 'counts') ? invCount(seed[0]) : undefined;
        const grow = opt('crops', 'timers') ? growTime(seed) : null;
        const m = o.dataset.frxText.trim().match(/^(.*?)\s*(\([\d,]+\))$/);
        rows.push({ o, cells: [m ? m[1] : o.dataset.frxText.trim(), m ? m[2] : '',
          have === undefined ? '' : `${num(have)}${cap ? ` / ${num(cap)}` : ''}`, grow ? grow.text : ''] });
        o.classList.toggle('frx-opt-max', have !== undefined && !!cap && have >= cap);
      }
      lineUpOptions(select, rows, [{}, { sep: ' ', right: true }, { right: true }, {}]);
      const chosen = select.options[select.selectedIndex];
      select.classList.toggle('frx-opt-max', !!chosen && chosen.classList.contains('frx-opt-max'));
      face(select);
    }
    const SORTS = [['game', 'The game\'s order (A-Z)'], ['quick', 'Grow time, shortest first'], ['slow', 'Grow time, longest first'],
      ['most', 'Seeds left, most first'], ['fewest', 'Seeds left, fewest first']];
    function sortOptions(select) {
      const chosen = select.options[select.selectedIndex];
      const all = gameOrder([...select.options]); // core: the game's order, remembered
      const tail = all.filter((o) => !seedOf(o) && o.dataset.frxAt !== '0');
      const opts = [...select.options];
      if (tail.length && tail.some((o, i) => opts[opts.length - tail.length + i] !== o)) select.append(...tail);
      const how = opt('crops', 'sort');
      const secs = (o) => { const g = growTime(seedOf(o)); return g ? g.secs : Infinity; };
      const amt = (o) => Number(o.dataset.amt) || 0;
      const key = { quick: secs, slow: (o) => -secs(o), most: (o) => -amt(o), fewest: amt }[how];
      reorderRows([...select.options].filter((o) => seedOf(o)), key ? (a, b) => key(a) - key(b) : null); // core
      if (chosen && !chosen.selected) chosen.selected = true;
    }
    function sortControl(select) {
      const title = select.closest('.item-inner') && select.closest('.item-inner').querySelector('.item-title');
      if (!title) return;
      let el = title.querySelector('.frx-crop-sort');
      if (!el) {
        el = document.createElement('span');
        el.className = 'frx-crop-sort';
        el.innerHTML = `<i class="fa-solid fa-arrow-down-wide-short"></i><select>${SORTS.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select>`;
        title.append(el);
        const pick = el.querySelector('select');
        pick.addEventListener('click', (e) => {
          e.stopPropagation();
          const a = el.closest('a[href]');
          if (!a) return;
          const href = a.getAttribute('href');
          a.removeAttribute('href');
          setTimeout(() => a.setAttribute('href', href), 0);
        });
        pick.addEventListener('change', () => { setOpt('crops', 'sort', pick.value); refreshAll(); });
      }
      const pick = el.querySelector('select');
      const how = opt('crops', 'sort');
      if (pick.value !== how) pick.value = how;
      el.title = `Seed list order (Toolkit): ${(SORTS.find(([v]) => v === how) || SORTS[0])[1]}`;
    }
    const face = (select) => faceSelect(select, select.classList.contains('frx-opt-max')); // core
    function infoFor(page, select) {
      const o = select.options[select.selectedIndex];
      const seed = o && seedOf(o);
      if (!seed) return '';
      const crop = item(seed[0]);
      const name = crop ? crop.name : 'this crop';
      const have = invCount(seed[0]);
      const b = boost();
      let base;
      let where;
      let field = 0; // the farm: plots holding this crop now (ready or growing), which a harvest adds before the planting
      if (page.dataset.page === 'grapejuicevat') {
        base = Number((page.querySelector('#estimated_crops') || {}).textContent) || 0; // the game's own estimate
        where = 'This Vat use:';
      } else {
        const plots = plotCount(page); // core
        const growing = page.querySelectorAll('img.cropitem:not(.harvest)').length;
        const planted = Math.min(Math.max(0, plots - growing), Number(o.dataset.amt) || 0);
        base = planted * seed[1];
        where = `${countText(planted, 'plot')}:`;
        field = [...page.querySelectorAll('img.cropitem')].filter((p) => plotCrop(p) === seed[0]).length * seed[1]; // core
      }
      const gain = base * b.factor;
      const parts = [];
      if (opt('crops', 'estimate') && base) {
        parts.push(`<span class="frx-lead">${where}</span> ${tipHtml(`about <b>${num(gain)} ${esc(name)}</b>`, b.text || 'No perks or meals that add crops')}`);
      }
      const grow = page.dataset.page === 'xfarm' && opt('crops', 'timers') ? growTime(seed) : null;
      if (grow) {
        parts.push(tipHtml(grow.secs ? `Grows in <b>${grow.text}</b>` : '<b>Grows instantly</b> (Breakfast Boost)', speedText()));
      }
      if (opt('crops', 'counts') && have !== undefined) {
        if (!page.frxHudCount) parts.push(countHtml(seed[0])); // else it's on HUD's line above (hudCountLine)
        const room = invState().cap ? Math.max(0, invState().cap - have) : Infinity;
        const coming = field * b.factor + gain;
        const waste = opt('crops', 'estimate') ? Math.max(0, coming - room) : 0;
        if (waste > 0) {
          const c = waste >= coming / 2 ? 'frx-c-bad' : 'frx-c-warn';
          parts.push(`<i class="fa-solid fa-triangle-exclamation ${c}"></i> about <b class="${c}">${num(waste)}</b> would go over your cap${field ? ` after this harvest${gain ? ' and the next planting' : ''}` : ''}`);
        }
      }
      if (isOn('mastery') && opt('mastery', 'seeds') && masteryInfo(seed[0])) parts.push(masteryHtml(seed[0]));
      if (eventsOn('farm')) parts.push(eventDropsHtml(o.dataset.item_id || o.value)); // core: event items this seed can drop now
      const line = parts.filter(Boolean).join(SEP);
      const pick = page.dataset.page === 'grapejuicevat' && opt('crops', 'vatpick') ? vatPick(page, select) : '';
      if (!line && !pick) return '';
      return `${TAG} ${line}${pick ? `<div class="frx-crop-pick">${pick}</div>` : ''}`;
    }
    function vatPick(page, select) {
      const o = select.options[select.selectedIndex];
      const chosen = o && seedOf(o);
      const left = Number((page.querySelector('#gj_left') || {}).textContent);
      const typed = Number((page.querySelector('#gjamt, .gjamt') || {}).value) || 0;
      const juices = Number.isFinite(left) ? Math.min(typed, left) : typed;
      const est = Number((page.querySelector('#estimated_crops') || {}).textContent) || 0;
      const cap = invState().cap;
      if (!chosen || !juices || !est || !cap) return '';
      const short = est / chosen[1] >= (Number(o.dataset.amt) || 0);
      const plots = short ? farmPlots() : est / juices / chosen[1]; // core: kept from your farm page
      if (!plots) return '';
      const factor = boost().factor;
      let best = null;
      for (const opt2 of select.options) {
        const seed = seedOf(opt2);
        const grow = seed && growTime(seed);
        const have = seed && invCount(seed[0]);
        if (!grow || have === undefined || (Number(opt2.dataset.amt) || 0) < plots * juices) continue;
        const gain = plots * juices * seed[1] * factor;
        if (have + gain > cap) continue;
        if (!best || seed[2] > best.seed[2]) best = { seed, grow, name: (opt2.dataset.frxText || opt2.textContent).trim().replace(/\s*\([\d,]+\)$/, '') };
      }
      if (!best) return `<span class="frx-lead">Longest grow time that fits under your cap:</span> none for ${countText(juices, 'juice')}`;
      return `<span class="frx-lead">Longest grow time that fits under your cap:</span> <b>${esc(best.name)}</b> (${best.grow.text})`;
    }
    function enhance(page) {
      const select = page.querySelector('select.seedid');
      if (!select) return;
      if (!page.frxCrops) {
        page.frxCrops = true;
        const gj = page.querySelector('#gjamt, .gjamt');
        if (gj) gj.addEventListener('input', () => setTimeout(() => refresh(page), 50)); // after the game updates its estimate
      }
      invForPage(page, page.dataset.page === 'grapejuicevat' ? 'Grape Juice Vat opened' : 'farm opened');
      refresh(page);
    }
    const gamePicker = (page) => page.querySelector('.farm-seed-picker');
    function leaveToGame(select) {
      for (const o of select.options) {
        if (o.dataset.frxText !== undefined && o.textContent !== o.dataset.frxText) o.textContent = o.dataset.frxText;
        o.classList.remove('frx-opt-max');
      }
      select.classList.remove('frx-opt-max');
      unfaceSelect(select); // core
      const sort = select.closest('.page').querySelector('.frx-crop-sort');
      if (sort) sort.remove();
    }
    function markPicker(popup) {
      if (!opt('crops', 'counts')) return;
      const page = ['xfarm', 'grapejuicevat'].flatMap((n) => [...pages(n)]).find((p) => gamePicker(p) && onScreen(p)); // core
      const select = page && page.querySelector('select.seedid');
      if (!select) return;
      for (const b of popup.querySelectorAll('.farm-seed-option')) {
        const label = (b.getAttribute('aria-label') || '').split(',')[0].trim();
        const o = [...select.options].find((x) => x.dataset.cropLabel === label);
        const seed = o && seedOf(o);
        const after = b.querySelector('.item-after');
        const title = b.querySelector('.item-title');
        if (!seed || !after) continue;
        if (isPhone() && title) placeHtml(title, 'frx-seed-have is-under', title, 'append', countHtml(seed[0]), 'span'); // core
        else placeHtml(after, 'frx-seed-have', after, 'prepend', countHtml(seed[0]), 'span'); // core
      }
    }
    const pickers = () => document.querySelectorAll('.farm-seed-popup').forEach((popup) => {
      markPicker(popup);
      sizePopup(popup, opt('crops', 'popup'), optionsCog('crops', ['popup'], 'Select Seeds')); // core
    });
    function hudCountLine(select) {
      const inner = select.closest('.item-inner');
      const title = inner && inner.querySelector('.item-title');
      const sort = title && title.querySelector('.frx-crop-sort');
      const said = title ? [...title.childNodes].filter((n) => n !== sort).map((n) => n.textContent).join('') : '';
      if (!title || !/\bin inventory\s*$/.test(said)) return false;
      const o = select.options[select.selectedIndex];
      const seed = o && seedOf(o);
      if (!seed || invCount(seed[0]) === undefined || !opt('crops', 'counts')) return false;
      const crop = item(seed[0]);
      const html = `${countHtml(seed[0])} ${esc(crop ? crop.name : '')} in inventory`;
      if (title.frxHtml === html && title.querySelector('.frx-count')) return true;
      title.frxHtml = html;
      title.innerHTML = html;
      if (sort) title.append(sort); // keeps its listeners
      return true;
    }
    function refresh(page) {
      const select = page.querySelector('select.seedid');
      if (!select) return;
      page.frxHudCount = hudCountLine(select);
      if (gamePicker(page)) {
        leaveToGame(select);
        const picker = gamePicker(page);
        placeHtml(picker.parentElement, 'frx-farm-tools', picker, 'before', `${isPhone() ? '' : viewIcon(page)}${opt('crops', 'seedorder')
          ? `${seedOrderHtml()}${settingsCog(farmHref('farmsettings.php'), 'Farm Settings')}` : ''}`, 'span'); // core
      } else {
        sortOptions(select);
        sortControl(select);
        if (opt('crops', 'counts') || opt('crops', 'timers')) markOptions(select);
      }
      const anchor = page.dataset.page === 'grapejuicevat'
        ? (page.querySelector('#estimated_crops') || select).closest('div[style*="dashed"]') || select.closest('.list-block')
        : select.closest('.list-block');
      placeHtml(page, 'frx-crop-info frx-note', anchor || select, 'after', `${isPhone() || !gamePicker(page) ? viewIcon(page) : ''}${infoFor(page, select)}`, 'div', true);
      if (page.dataset.page === 'xfarm') applyView(page);
    }
    const refreshAll = () => ['xfarm', 'grapejuicevat'].forEach((n) => pages(n).forEach(refresh));
    const VIEWS = [
      ['game', 'As in the game\'s Farm Settings'],
      ['full', 'Full', '4 plots to a row, the game\'s own'],
      ['m8', 'Middle', '8 plots to a row'],
      ['m11', 'Small', '11 plots to a row'],
      ['cond', 'Condensed', 'One box per crop, the game\'s own'],
    ];
    const condensed = (page) => !!page.querySelector('#condensed');
    function viewOf(page) {
      const v = opt('crops', 'view');
      if (v === 'game' || (v === 'cond' && !page.querySelector('#crops-condensed'))) return condensed(page) ? 'cond' : 'full';
      return v === 'm11' && isPhone() ? 'm8' : v;
    }
    function applyView(page) {
      const v = viewOf(page);
      for (const [k] of VIEWS) page.classList.toggle(`frx-farm-${k}`, opt('crops', 'view') !== 'game' && k === v);
      const grid = page.querySelector('#crops');
      if (grid && condensed(page) && v !== 'cond' && !grid.frxTaps && typeof window.bindReadyCropHarvest === 'function') {
        grid.frxTaps = true;
        window.bindReadyCropHarvest(page);
      }
    }
    const viewIcon = (page) => (page.dataset.page === 'xfarm' && opt('crops', 'views')
      ? '<a href="javascript:;" class="frx-cog frx-farm-view" title="How your crops are shown"><i class="fa-solid fa-table-cells"></i></a>' : '');
    function pickView(page) {
      toolkitBox('How your crops are shown', () => VIEWS.filter(([k]) => k !== 'game' && !(k === 'm11' && isPhone())) // core
        .map(([k, label, sub]) => (k === 'cond' && !page.querySelector('#crops-condensed')
          ? '<div class="frx-box-line">For Condensed too, pick it in the game\'s Farm Settings (the gear by the seed button).</div>'
          : boxChoice('view', k, label, sub, viewOf(page) === k))).join(''), (el) => {
        setOpt('crops', 'view', el.dataset.v);
        optionsChanged(); // core
      });
    }
    function feedOptions(page) {
      if (!opt('crops', 'feed')) return;
      const select = page.querySelector('select.feedloadid');
      if (!select) return;
      const rows = [];
      for (const o of select.options) {
        const ym = Number(o.dataset.ym);
        if (!ym) continue;
        if (o.dataset.frxText === undefined) o.dataset.frxText = o.textContent;
        const m = o.dataset.frxText.trim().match(/^(.*?)\s*(\([\d,]+\))$/);
        rows.push({ o, cells: [m ? m[1] : o.dataset.frxText.trim(), m ? m[2] : '', `${num(Math.max(1, Math.floor(ym / 120)))} Feed each`] });
      }
      lineUpOptions(select, rows, [{}, { sep: ' ', right: true }, { right: true }]); // core
    }
    function remind() {
      const how = remindHow(opt('crops', 'remind')); // core
      const st = farmCropsState(); // core
      const farm = document.querySelector('a[href^="xfarm.php?id="]');
      const now = Date.now();
      const times = new Map();
      for (const c of (st ? st.crops : [])) if (c.ready > now) times.set(c.ready, [...(times.get(c.ready) || []), c]);
      setReminders([...times].map(([at, crops]) => ({ key: `crops:${at}`, at, title: 'Crops grown',
        body: `${andList(crops.map((c) => `${itemName(c.id)} (${num(c.n)})`))} ${crops.length === 1 ? 'is' : 'are'} ready to harvest on your farm.`,
        page: farm ? farm.getAttribute('href') : 'index.php', how, feature: 'crops', push: 'crops' })), 'crops'); // core
    }
    feature({
      id: 'crops',
      category: 'Farm', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-crop', 'frx-seed', 'frx-farm-tools'],
      name: 'Crop Amounts',
      summary: 'What a planting gives, grow times, counts',
      description: 'On the farm and the Grape Juice Vat, a line under the seed menu: about how many the planting gives with your perks and meals, how long it takes to grow with your perks (farm), how many you have against your cap (warning when some would go over it), and the crop\'s mastery. The game\'s seed picker shows how many of each crop you have, red at your cap (it shows grow times and has its own order in Farm Settings). Where the game still has the old seed menu, the Toolkit adds the counts, grow times and an order of its own (the icon by "Selected Seeds", or here). At the Vat, the crop with the longest grow time that fits under your cap. The Feed Mill\'s crop list shows how much Feed one of each crop makes. If you switch on Replant, tapping Harvest All also taps Plant All for you 0.6 seconds later. A reminder when your crops are grown, if you choose one: in the game, or a system notification (in the game instead where your browser can\'t show one), with a voice too if you like; the times are the game\'s own from the last time the farm was open, tapping it opens the farm, and it makes no requests to the game.',
      options: [
        { key: 'counts', label: 'How many you have (in the seed list and on the line, red at your cap)' },
        { key: 'estimate', label: 'What the planting gives, and the over-the-cap warning' },
        { key: 'timers', label: 'Grow times with your perks (in the seed list, and on the farm\'s line)' },
        { key: 'vatpick', label: 'Grape Juice Vat: the longest grow time that fits under your cap' },
        { key: 'feed', label: 'Feed Mill: how much Feed one of each crop makes, in its crop list' },
        { key: 'seedorder', label: 'By the game\'s seed button: its Seed Display Order (Alphabetical or Growth Time, the game\'s own setting) and a cog to Farm Settings' },
        { key: 'views', label: 'On the farm: an icon to pick how your crops are shown' },
        { key: 'view', label: 'How your crops are shown (also that icon):', choices: VIEWS.map(([k, label, sub]) => [k, k.startsWith('m') ? `${label} (${sub})` : label]), default: 'game' },
        { key: 'popup', label: 'Height of the "Select Seeds" window, on a wide screen:', choices: POPUP_SIZES, default: 'game' }, // core
        { key: 'sort', label: 'Seed list order, where the game has the old seed menu (also the icon by "Selected Seeds"):', choices: SORTS, default: 'game' },
        { key: 'replant', label: 'Replant: when you tap Harvest All, Plant All is tapped for you 0.6 seconds later (the game still asks "Plant all seeds?" if you have that on)', default: false },
        { key: 'remind', label: 'Reminder: crops grown', remind: 'Crops grown', push: 'crops', choices: REMIND_HOW, default: 'off' },
      ],
      css: `
        .frx-crop-info { margin: 6px 15px 10px; min-height: 1.45em; text-align: left; } /* core's .frx-note: size, colour */
        .frx-crop-pick { margin-top: 2px; }
        /* The crop views. The groups are squeezed to nothing, not taken away: the game places its harvest animation by
           their box. While digging the game's own view shows. */
        :is(.frx-farm-full, .frx-farm-m8, .frx-farm-m11):not(.farm-dig-mode) #crops { display: block !important; }
        :is(.frx-farm-full, .frx-farm-m8, .frx-farm-m11):not(.farm-dig-mode) #crops-condensed { height: 0 !important; min-height: 0 !important; padding: 0 !important; overflow: hidden; }
        .frx-farm-cond #crops { display: none !important; }
        :is(.frx-farm-m8, .frx-farm-m11):not(.farm-dig-mode) #crops { display: grid !important; grid-template-columns: repeat(var(--frx-plots), minmax(0, 1fr)); gap: 6px 4px; padding: 6px 4px 12px !important; }
        .frx-farm-m8 { --frx-plots: 8; --frx-plot: 42px; }
        .frx-farm-m11 { --frx-plots: 11; --frx-plot: 36px; }
        :is(.frx-farm-m8, .frx-farm-m11) #crops > .row { display: contents; }
        :is(.frx-farm-m8, .frx-farm-m11) #crops > .row::before, :is(.frx-farm-m8, .frx-farm-m11) #crops > .row::after { display: none; }
        :is(.frx-farm-m8, .frx-farm-m11) #crops [class*="col-"] { width: auto !important; margin: 0 !important; text-align: center; }
        :is(.frx-farm-m8, .frx-farm-m11) #crops .cropitem { width: var(--frx-plot) !important; height: var(--frx-plot) !important; }
        /* An empty plot's Plant button: the word only, as wide as its plot. */
        :is(.frx-farm-m8, .frx-farm-m11) #crops .crop-plant-btn { width: auto !important; padding: 0 2px; font-size: var(--frx-size-note); }
        :is(.frx-farm-m8, .frx-farm-m11) #crops :is(.crop-plant-btn i, span > br) { display: none; }
        @media (max-width: ${PHONE_W}px) {
          .frx-farm-m8 { --frx-plot: 34px; }
          .frx-crop-info > .frx-farm-view { float: right; padding: 6px 10px; margin: -6px -10px -6px 6px; }
        }
        .farm-seed-option .frx-seed-have { margin-right: 10px; font-size: inherit; }
        .farm-seed-option .frx-seed-have.is-under { display: block; margin: 0; font-size: var(--frx-under); line-height: 1.3; }
        /* Lined up: the game's grow time gets a fixed width, so a short one ("6s") doesn't push the count out of line. */
        .farm-seed-option .frx-seed-have + .farm-seed-time { display: inline-block; min-width: 5.5em; text-align: right; }
        .frx-crop-sort { position: relative; display: inline-block; margin-left: 6px; padding: 0 2px; color: var(--frx-link); }
        .frx-crop-sort select { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
      `,
      init() {
        document.addEventListener('click', (e) => {
          const b = e.isTrusted && isOn('crops') && opt('crops', 'replant') && e.target.closest && e.target.closest('.harvestallbtn'); // the grouped view's "Potato (44)" too (it harvests that crop); while digging, Plant All is off and nothing is pressed
          const page = b && b.closest('.page[data-page="xfarm"]');
          if (!page || b.classList.contains('disabled') || b.hasAttribute('disabled')) return;
          pressAfter(page, '.plantallbtn', 600, 'Replant: Plant All after your Harvest All'); // core
        }, true);
        onTapped('.frx-farm-view', (el) => pickView(el.closest('.page'))); // core
        onEffectsChange(refreshAll); // a cookie started or ran out
        onWindowChange(() => { refreshAll(); pickers(); }); // core
        onGameSelect('select.seedid', (select, page) => { if (page) refresh(page); }); // core: a seed picked
        onPerksChange(refreshAll);
        onInventoryChange(refreshAll);
        onMasteryChange(refreshAll); // the seed line's mastery (e.g. read again on an item's page)
        onFarmCropsChange(remind); // core: the farm's crops were read again
        onGameSelect('select[data-frx-opt="crops.remind"]', () => setTimeout(remind, 0)); // core
        remind();
      },
      scan() {
        ['xfarm', 'grapejuicevat'].forEach((n) => pages(n).forEach(enhance));
        pickers();
        pages('feedmill').forEach(feedOptions);
      },
    });
  })();
  (() => {
    const idOf = rowItemId; // core: a shop row's item id
    const isBundle = (id) => !!CONTAINERS[id] && !CONTAINERS[id][1] && CONTAINERS[id][3].length > 0;
    const priceOf = (li) => { const p = rowPrice(li, 'Gold'); return p && p[1] === 'Gold' ? p[0] : 0; }; // all Gold here
    function sections(page) {
      return [...page.querySelectorAll('.content-block-title')].map((title) => {
        const lists = [];
        for (let n = title.nextElementSibling; n && !n.classList.contains('content-block-title'); n = n.nextElementSibling) {
          n.querySelectorAll('ul').forEach((ul) => lists.push(ul));
        }
        return { title, lists };
      });
    }
    const rowsOf = (ul) => [...ul.children].filter((li) => li.tagName === 'LI' && idOf(li));
    const addLine = (li, cls, html) => rowLine(li, `frx-fm-line ${cls}`, html, cls === 'frx-fm-info' ? ROW_FIRST : 5);
    const qtyOf = (li) => parseInt((li.querySelector('input.qty') || {}).value, 10) || 0;
    const ownedText = (id, li) => countHtml(id, qtyOf(li));
    function infoLine(li) {
      const id = idOf(li);
      const parts = [];
      const mode = li.dataset.frxFm;
      if (opt('flea', 'owned') && mode !== 'gold') parts.push(ownedText(id, li));
      if (li.dataset.frxFm === 'rotating' && opt('flea', 'rotating') && FLEA[id]) {
        const ways = FLEA[id][1];
        const dir = li.dataset.frxFmMoved;
        const up = dir ? `<i class="fa-solid fa-arrow-${dir} frx-fm-moved" title="Moved ${dir} by the Toolkit: ${dir === 'up' ? 'harder' : 'easier'} to get elsewhere"></i> ` : '';
        parts.push(up + (ways.length ? `<span class="frx-lead">Also from:</span> ${waysText(ways)}` : 'Not found anywhere else'));
      }
      const html = parts.filter(Boolean).join(SEP);
      addLine(li, 'frx-fm-info', html);
    }
    function bundleBox(id, prices, cost) {
      const w = containerWorth(id, prices);
      const worth = !w ? '' : w.priced ? `Bought one by one here: ${worthText(w, 'this shop')}${cost ? `. The bundle costs ${num(cost)} Gold` : ''}.`
        : `This shop ${worthText(w, 'this shop')}.`;
      return `${containerInside(id)}${worth ? `<div class="frx-fm-worth">${worth}</div>` : ''}`;
    }
    const waysText = (ways) => waysHtml(ways, opt('flea', 'peruse'));
    function oddsNote(title, on) {
      const scope = title.parentElement;
      if (!on) { noteAt(scope, 'frx-fm-note', title, 'after', ''); return; }
      const p = oddsPerks();
      const used = ODDS_PERKS.filter((n) => p[n]);
      const perks = ODDS_PERKS.some((n) => p[n] === null)
        ? ` ${perksUnseenText()}` // core
        : used.length ? ` Counting your ${andList(used)}.` : '';
      const lead = 'Hardest to get elsewhere first';
      const moved = '; <i class="fa-solid fa-arrow-up frx-fm-moved"></i> or <i class="fa-solid fa-arrow-down frx-fm-moved"></i> marks a row moved from the game\'s order.';
      const boosts = MEAL.perTry.filter((id) => MEALS[id]).map((id) => {
        const pct = ((MEALS[id].short || MEALS[id].effect).match(/(\d+)%/) || [])[1];
        return `${itemName(id)}${pct ? ` (+${pct}%)` : ''}`;
      });
      const rest = opt('flea', 'peruse')
        ? `${moved} Odds from ${buddyLink()} (averages), per AP or Large Net.${perks} ${andList(boosts)} give more while they last.`
        : `${moved} Odds from ${buddyLink()} (averages), per catch or explore.${perks}`;
      noteAt(scope, 'frx-fm-note', title, 'after', foldNote('flea.note', lead, rest)); // core: folded on a phone
    }
    function enhance(page) {
      const all = sections(page);
      const prices = {};
      for (const s of all) for (const ul of s.lists) for (const li of rowsOf(ul)) if (priceOf(li)) prices[idOf(li)] = priceOf(li);
      const sig = `${Object.entries(prices).join(',')}|${invState().at}|${Object.keys(invState().counts).length}|${JSON.stringify(oddsPerks())}`;
      if (page.frxFmSig === sig) return;
      page.frxFmSig = sig;
      for (const s of all) {
        const rotating = /Current Items/i.test(s.title.textContent);
        const golds = /Gold Items/i.test(s.title.textContent);
        if (rotating) oddsNote(s.title, opt('flea', 'rotating'));
        for (const ul of s.lists) {
          const rows = rowsOf(ul);
          const hardest = rotating && opt('flea', 'rotating');
          const cmp = hardest ? (a, b) => (FLEA[idOf(b)] ? FLEA[idOf(b)][0] : 1) - (FLEA[idOf(a)] ? FLEA[idOf(a)][0] : 1)
            : opt('flea', 'bundles') && rows.some((li) => isBundle(idOf(li))) ? (a, b) => (isBundle(idOf(b)) ? 1 : 0) - (isBundle(idOf(a)) ? 1 : 0)
              : null;
          const order = reorderRows(rows, cmp);
          const moved = hardest ? movedRows(order) : new Map();
          for (const li of rows) {
            if (moved.has(li)) li.dataset.frxFmMoved = moved.get(li); else delete li.dataset.frxFmMoved;
            const id = idOf(li);
            li.dataset.frxFm = rotating ? 'rotating' : golds ? 'gold' : 'always';
            infoLine(li);
            const box = opt('flea', 'bundles') ? bundleBox(id, prices, priceOf(li)) : '';
            if (box && containerInside(id)) {
              addLine(li, 'frx-fm-bundle', box);
              li.classList.toggle('frx-fm-is-bundle', isBundle(id));
            }
          }
        }
      }
    }
    const wants = (page) => ({ count: opt('flea', 'shops'), about: page.dataset.page === 'eventshop' && opt('flea', 'eventshop'), perTry: opt('flea', 'peruse') });
    const shops = () => openShops().forEach(([page, rows]) => {
      if (page.dataset.page === 'flea') return;
      const show = wants(page);
      if ((show.count || show.about) && !page.querySelector('li strong[data-inv]')) invForPage(page, `${pageTitle(page) || page.dataset.page} opened`); // core
      rows.forEach(([li, id]) => markShopRow(li, id, show));
    });
    feature({
      id: 'flea',
      category: 'Town', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-fm', 'frx-shop'],
      name: 'Flea Market',
      summary: 'Bundles, other sources, your counts',
      description: 'Bundles go to the top with what\'s inside and what that would cost bought one by one. The hourly items say where else they come from, hardest to get elsewhere first (an arrow marks a row moved from the game\'s order), with drop odds per AP or Large Net for your perks. Each row shows how many you have, and once you change the amount, how many you\'d have after buying it; every other shop shows the same counts. In the Event Shop each item also says where else it comes from, what it does and what it\'s used for (your open Help Requests first), whatever the event sells. It never buys anything. A reminder at the top of each hour when the hourly items change, if you choose one; it goes by the clock and makes no requests to the game.',
      options: [
        { key: 'bundles', label: 'Bundles first, with what\'s inside' },
        { key: 'rotating', label: 'Hourly items: how else to get them, hardest first' },
        { key: 'peruse', label: 'Odds per AP and per Large Net, with your perks (off: per catch or explore)' },
        { key: 'owned', label: 'How many of each you have (and after buying, once you change the amount)' },
        { key: 'shops', label: 'The same counts in every other shop' },
        { key: 'eventshop', label: 'In the Event Shop: where else each item comes from, what it does and what it\'s used for' },
        { key: 'remind', label: 'Reminder: the hourly items changed', remind: 'Flea Market: the hourly items changed', choices: REMIND_HOW, default: 'off' },
      ],
      css: `
        .frx-fm-line { line-height: 1.6; } /* core's rowLine, with room for chips */
        .frx-fm-worth { margin-top: 2px; color: var(--frx-text); }
        .frx-fm-note { margin-top: -4px; }
        .frx-fm-moved { font-size: var(--frx-size-small); color: var(--frx-text); }
      `,
      init() {
        const redo = () => {
          pages('flea').forEach((p) => { p.frxFmSig = ''; enhance(p); });
          shops();
        };
        onInventoryChange(redo);
        onPerksChange(redo);
        onQuestsChange(shops); // the Help Requests that want an item
        remindersFrom('flea', () => { // core: asked again after each one
          const at = (Math.floor(Date.now() / 36e5) + 1) * 36e5;
          return [{ key: `flea:${at}`, at, title: 'Flea Market items changed', body: 'The Flea Market has new hourly items.',
            page: 'flea.php', how: remindHow(opt('flea', 'remind')), feature: 'flea' }];
        });
        onAmountChange((e, row) => {
          const li = row.closest('li');
          const page = li && li.closest('.page');
          if (!page) return;
          if (page.dataset.page === 'flea' ? li.dataset.frxFm : li.querySelector('.frx-shop-info')) {
            requestAnimationFrame(() => keepScroll(() => (page.dataset.page === 'flea' ? infoLine(li) : markShopRow(li, idOf(li), wants(page)))));
          }
        });
      },
      scan() {
        pages('flea').forEach((p) => {
          if (opt('flea', 'owned')) invForPage(p, 'Flea Market opened');
          enhance(p);
        });
        shops();
      },
    });
  })();
  (() => {
    const sortBy = () => store.get('pets.sort', 'game');
    const rowsOf = (ul) => [...ul.children].filter((li) => li.tagName === 'LI' && li.querySelector('.collectindvpetitembtn[data-itemid]'));
    function overMax(li) {
      const btn = li.querySelector('.collectindvpetitembtn[data-itemid]');
      const have = invCount(btn.dataset.itemid);
      const cap = invState().cap;
      if (cap && have !== undefined) return have + (Number(btn.dataset.foundamt) || 0) > cap;
      const onhand = li.querySelector('.petitemonhand');
      return !!onhand && /color:\s*red/i.test(onhand.getAttribute('style') || ''); // the game's own marking
    }
    function resort(page) {
      if (!page.frxPets) return; // only where the toggle is (Inventory Monitor owners)
      const over = sortBy() === 'over';
      for (const ul of page.querySelectorAll('.list-block ul')) {
        reorderRows(rowsOf(ul), over ? (a, b) => (overMax(b) ? 1 : 0) - (overMax(a) ? 1 : 0) : null);
      }
    }
    const ownsMonitor = (page) => hasPerk('Inventory Monitor') === true || /you have the Inventory Monitor perk/i.test(page.textContent);
    const layoutOf = () => countLayout('pets'); // core
    function cards(page, show) {
      const on = opt('pets', 'cards');
      const layout = layoutOf();
      const monitor = ownsMonitor(page);
      if (on) invForPage(page, 'All Pet Items opened'); // core: your counts for the cards
      for (const list of page.querySelectorAll('.list-block')) {
        if (!list.querySelector('.collectindvpetitembtn')) continue;
        list.classList.toggle('frx-pet-cards', on);
        ['tiles', 'list', 'pictures'].forEach((l) => list.classList.toggle(`frx-pet-${l}`, on && l === layout));
        setCountSize(list, opt('pets', 'size'), on); // core's sizes
        for (const li of rowsOf(list.querySelector('ul'))) {
          const btn = li.querySelector('.collectindvpetitembtn');
          const id = btn.dataset.itemid;
          const name = ((li.querySelector('.item-title strong') || {}).textContent || '').trim();
          const over = monitor ? overMax(li) : capClass(id).trim() === 'is-max';
          li.classList.toggle('is-max', on && over);
          if (on && name) li.title = name;
          const have = invCount(id);
          const cap = invState().cap;
          const html = on && have !== undefined ? `<b class="frx-count${over ? ' is-max' : ''}">${num(have)}${cap ? ` / ${num(cap)}` : ''}</b>` : '';
          placeHtml(li.querySelector('.item-inner'), 'frx-pet-count', li.querySelector('.item-title'), 'after', html); // core
        }
      }
      let tools = show.querySelector('.frx-pet-tools');
      if (!tools) {
        show.insertAdjacentHTML('beforeend', ` <span class="frx-pet-tools">${TAG}<span class="frx-pet-cog"></span></span>`);
        tools = show.querySelector('.frx-pet-tools');
      }
      setHtml(tools.querySelector('.frx-pet-cog'), optionsCog('pets', [isPhone() ? 'phone' : 'wide', 'size', 'cards'], 'Pet Items')); // core
    }
    function enhance(page) {
      const show = [...page.querySelectorAll('.card-content-inner')].find((c) => c.querySelector('.setallpetfilterbtn'));
      if (!show) return;
      cards(page, show);
      if (!ownsMonitor(page)) return;
      if (!page.frxPets) {
        page.frxPets = true;
        invForPage(page, 'All Pet Items opened'); // over max needs your counts now
        show.querySelector('.frx-pet-tools').insertAdjacentHTML('beforeend', ` <span class="frx-pet-sort">Sort:
          <a href="javascript:;" class="frx-chip frx-toggle frx-pet-toggle" role="switch"></a></span>`);
        const toggle = show.querySelector('.frx-pet-toggle');
        const draw = () => {
          const on = sortBy() === 'over';
          toggle.classList.toggle('is-on', on);
          toggle.setAttribute('aria-checked', on);
          setHtml(toggle, `<i class="fa-${on ? 'solid fa-square-check' : 'regular fa-square'}"></i> Over max first`);
        };
        draw();
        toggle.addEventListener('click', () => {
          store.set('pets.sort', sortBy() === 'over' ? 'game' : 'over');
          draw();
          keepScroll(() => resort(page));
        });
      }
      resort(page);
    }
    feature({
      id: 'pets',
      category: 'Items and mastery', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-pet'],
      name: 'Pet Items',
      summary: 'All Pet Items as cards, items over your cap first',
      description: 'On the All Pet Items page, the items laid out as cards like Place Counts (tiles or a list; pictures or a list on a phone), each with your count "have / cap" and the game\'s own "Found" button, which collects it as always. Red when collecting it would go over your cap if you have the Inventory Monitor perk, else red at your cap. With that perk, a "Sort: Over max first" toggle next to the game\'s "Show:" filter (it works with either filter): on, the items that would go over your cap go to the top while every item is still shown; off, the game\'s order. The gear by the Toolkit tag has this page\'s settings. Your counts are read when the page opens and when you come back to it.',
      options: [
        { key: 'cards', label: 'All Pet Items as cards (your count on each; the game\'s Found buttons as always)' },
        { key: 'wide', label: 'Layout on a wide screen:', choices: COUNT_CHOICES.wide, default: 'B' }, // core: the same as Place Counts'
        { key: 'size', label: 'Card size:', choices: COUNT_SIZES, default: 's' }, // core
        { key: 'phone', label: 'Layout on a phone:', choices: COUNT_CHOICES.phone, default: 'E' },
      ],
      css: `
        .frx-pet-tools { display: inline-block; margin-left: 12px; white-space: nowrap; font-size: var(--frx-size-body); color: var(--frx-text); }
        .frx-pet-sort { display: inline-block; margin-left: 6px; white-space: nowrap; }
        /* As cards: the game's own list, laid out as core's count tiles (.frx-ic-tile) / list / pictures. */
        .list-block.frx-pet-cards ul { display: grid; gap: 5px; padding: 8px; background: none; }
        .list-block.frx-pet-cards ul::before, .list-block.frx-pet-cards ul::after,
        .list-block.frx-pet-cards .item-inner::after, .list-block.frx-pet-cards .item-inner::before,
        .list-block.frx-pet-cards li::before, .list-block.frx-pet-cards li::after { display: none; }
        .list-block.frx-pet-cards .item-inner { border: 0; background-image: none; }
        .list-block.frx-pet-cards li { border: 1px solid var(--frx-border); border-radius: 8px; overflow: hidden; }
        .list-block.frx-pet-cards li.is-max { border-color: var(--frx-bad); }
        .list-block.frx-pet-cards .item-content { padding: 0; min-height: 0; }
        .list-block.frx-pet-cards .item-inner { padding: 0; margin: 0; min-height: 0; }
        .list-block.frx-pet-cards .item-title br, .list-block.frx-pet-cards .petitemonhand { display: none; }
        .list-block.frx-pet-cards .item-title { white-space: normal; line-height: 1.2; }
        /* Sizes: core's --frx-ick (Extra small 0.8, Small 1, Large 1.3, Extra large 1.6), as on every count card. */
        .list-block.frx-pet-cards .item-title strong { display: block; font-size: calc(var(--frx-size-small) * var(--frx-ick, 1)); }
        .list-block.frx-pet-cards .item-title > span { font-size: calc(var(--frx-size-small) * var(--frx-ick, 1)) !important; color: var(--frx-muted); }
        .list-block.frx-pet-cards .frx-pet-count { font-size: calc(var(--frx-size-small) * var(--frx-ick, 1)); }
        .list-block.frx-pet-cards .item-after { margin: 0; padding: 0; height: auto; max-height: none; flex-shrink: 0; align-items: center; } /* the game's is a fixed height */
        .list-block.frx-pet-cards .collectindvpetitembtn { min-height: calc(32px * var(--frx-ick, 1)); line-height: calc(30px * var(--frx-ick, 1));
          padding: 0 10px; font-size: calc(11px * var(--frx-ick, 1)) !important; }
        /* Tiles: picture, name, from, count, Found. */
        .list-block.frx-pet-tiles ul { grid-template-columns: repeat(auto-fill, minmax(calc(130px * var(--frx-ick, 1)), 1fr)); }
        .list-block.frx-pet-tiles .item-content, .list-block.frx-pet-tiles .item-inner { flex-direction: column; align-items: center; text-align: center; }
        .list-block.frx-pet-tiles .item-content { padding: 6px 4px; }
        .list-block.frx-pet-tiles .item-media { padding: 0; }
        .list-block.frx-pet-tiles .item-media img { width: calc(36px * var(--frx-ick, 1)); height: calc(36px * var(--frx-ick, 1)); }
        .list-block.frx-pet-tiles .item-inner > * { margin: 1px 0; }
        /* List: two columns of short rows. */
        .list-block.frx-pet-list ul { grid-template-columns: repeat(auto-fill, minmax(calc(300px * var(--frx-ick, 1)), 1fr)); }
        .list-block.frx-pet-list .item-content { padding: 4px 6px; gap: 6px; align-items: center; }
        .list-block.frx-pet-list .item-inner { align-items: center; align-self: stretch; }
        .list-block.frx-pet-list .item-after { align-self: center; }
        .list-block.frx-pet-list .item-media { padding: 0; }
        .list-block.frx-pet-list .item-media img { width: calc(28px * var(--frx-ick, 1)); height: calc(28px * var(--frx-ick, 1)); }
        .list-block.frx-pet-list .item-inner { gap: 8px; }
        .list-block.frx-pet-list .item-title { flex: 1; min-width: 0; }
        /* Pictures (phones): picture, count and Found, three across; the name is the tile's tooltip. */
        .list-block.frx-pet-pictures ul { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; padding: 6px; }
        .list-block.frx-pet-pictures .item-content, .list-block.frx-pet-pictures .item-inner { flex-direction: column; align-items: center; text-align: center; }
        .list-block.frx-pet-pictures .item-content { padding: 5px 2px; }
        .list-block.frx-pet-pictures .item-media { padding: 0; }
        .list-block.frx-pet-pictures .item-media img { width: calc(32px * var(--frx-ick, 1)); height: calc(32px * var(--frx-ick, 1)); }
        .list-block.frx-pet-pictures:is(.frx-sz-l, .frx-sz-xl) ul { grid-template-columns: repeat(2, minmax(0, 1fr)); } /* bigger: two across */
        .list-block.frx-pet-pictures .item-title { display: none; }
        .list-block.frx-pet-pictures .item-inner > * { margin: 1px 0; }
        /* A finger-sized Found on a phone (Brad, 2026-12-09: careful with buttons on a phone). */
        @media (max-width: ${PHONE_W}px) { .list-block.frx-pet-cards .collectindvpetitembtn { min-height: 40px; line-height: 38px; } }
        .frx-pet-toggle { margin-left: 4px; }
        /* On, in the cap's red (it's about going over the cap; Brad, 2026-11-21); the words stay plain. */
        .frx-chip.frx-toggle.frx-pet-toggle.is-on { border-color: var(--frx-bad); box-shadow: inset 0 0 0 1px var(--frx-bad); }
        .frx-chip.frx-toggle.frx-pet-toggle.is-on i { color: var(--frx-bad); }
      `,
      init() {
        onInventoryChange(() => pages('allpetitems').forEach((p) => { resort(p); this.scan(); }));
        onWindowChange(() => this.scan()); // core: a window that crosses the phone width switches layout
      },
      scan() {
        pages('allpetitems').forEach(enhance);
      },
    });
  })();
  (() => {
    const toNum = toCount; // core: "1,234" -> 1234
    const tiersSaved = templeTiers;
    function chainPage(page) {
      const input = page.querySelector('input.itemamt');
      const chain = templeChain(page);
      const { done, tiers } = chain;
      if (!input || !opt('temple', 'fill') || Number.isNaN(done) || !tiers.length) return;
      const have = chain.have !== undefined ? chain.have : toNum(input.getAttribute('value'));
      const last = tiers[tiers.length - 1];
      const next = tiers.find((t) => t > done);
      const sig = `${done}:${have}:${tiers.join(',')}`;
      let box = page.querySelector('.frx-tp-fill');
      let chips = page.querySelector('.frx-tp-chips');
      if (box && box.frxSig === sig) return;
      if (!box) {
        const title = input.closest('li').querySelector('.item-title');
        const after = input.closest('.item-after');
        if (!title || !after) return;
        const game = document.createElement('span');
        game.className = 'frx-tp-game';
        game.hidden = true;
        game.append(...title.childNodes);
        box = document.createElement('div');
        box.className = 'frx-tp-fill';
        title.append(game, box);
        title.parentElement.classList.add('frx-tp-row');
        chips = document.createElement('div');
        chips.className = 'frx-tp-chips';
        after.before(chips);
        chips.addEventListener('click', (e) => {
          const b = e.target.closest('[data-frx-amt]');
          if (!b) return;
          fillAmount([input], b.dataset.frxAmt); // core
        });
      }
      box.frxSig = sig;
      const btn = (n, label) => (n > 0 ? `<a href="javascript:;" class="frx-chip frx-act" data-frx-amt="${n}">${label} (${num(n)})</a>` : '');
      const toNext = next - done;
      const toEnd = last - done;
      const list = done >= last ? [] : [
        toNext <= have ? btn(toNext, 'Next reward') : '',
        toEnd <= have && toEnd !== toNext ? btn(toEnd, 'Finish chain') : '',
        have !== toNext && have !== toEnd ? btn(have, 'Max') : '',
      ].filter(Boolean);
      const btns = list.join('');
      setHtml(box, `${TAG} ${done >= last ? 'This chain is finished.'
        : btns ? `<span class="frx-lead">Have</span> <b>${num(have)}</b>` : 'You have none to sacrifice.'}`);
      setHtml(chips, list.length ? `${list.slice(0, -1).join('')}<span class="frx-tp-go">${list[list.length - 1]}then press GO</span>` : '');
    }
    function rowInfo(li) {
      const a = li.querySelector('a[href*="templeitem.php?id="]');
      const text = rowText(li); // core: the game's own text, without the Toolkit's lines under the name
      const items = text.match(/([\d,]+)\s*\/\s*([\d,]+)\s*Items Sacrificed/i);
      if (!a || !items) return null;
      const claimed = text.match(/([\d,]+)\s*\/\s*([\d,]+)\s*Rewards Claimed/i);
      const id = hrefId(a);
      const secretHave = text.match(/Sacrifice:\s*(.+?)\s*\(You have ([\d,]+)\)/i);
      const sac = secretHave ? secretHave[1] : (text.match(/Sacrifice:\s*(.+?)\s*[\d,]+\s*\/\s*[\d,]+\s*Rewards/i) || [])[1] || '';
      const reward = (text.match(/^\s*(.+?)\s*Sacrifice:/i) || [])[1] || '';
      const done = toNum(items[1]);
      const total = toNum(items[2]);
      const tiers = tiersSaved()[id];
      const ready = tiers && claimed ? Math.max(0, tiers.filter((t) => t <= done).length - toNum(claimed[1])) : 0;
      const have = secretHave ? toNum(secretHave[2]) : sac ? invCountByName(sac) : undefined;
      const goal = isOn('goals') ? goalOf(ITEM_BY_NAME[reward]) : null;
      const secret = /^Certificate of .+ Giving$/i.test(reward);
      return { li, id, sac, done, total, tiers, ready, have, goal, secret, finished: done >= total, canFinish: have !== undefined && have >= total - done };
    }
    function listLine(r) {
      if (r.finished) return r.ready ? `<b class="frx-c-warn">${r.ready === 1 ? 'A reward' : `${r.ready} rewards`} ready to claim</b>` : '';
      const left = r.total - r.done;
      const parts = [];
      if (r.goal && r.goal.part) parts.push(`<span class="frx-goal-tag">${esc(r.goal.goal.name)}</span>`);
      if (r.ready) parts.push(`<b class="frx-c-warn">${r.ready === 1 ? 'A reward' : `${r.ready} rewards`} ready to claim</b>`);
      parts.push(r.have === undefined ? `${num(left)} to finish`
        : `${r.canFinish ? `<b class="frx-c-good">${num(r.have)} / ${num(left)}</b>` : `${num(r.have)} / ${num(left)}`} to finish`);
      const next = r.tiers && r.tiers.find((t) => t > r.done);
      if (next && next < r.total) parts.push(`next reward in ${num(next - r.done)}`);
      return parts.join(SEP);
    }
    function templeList(page) {
      const rows = [...page.querySelectorAll('li')].map(rowInfo).filter(Boolean);
      const sig = `${rows.map((r) => `${r.id}:${r.done}:${r.have}:${r.ready}`).join(',')}|${opt('temple', 'sort')}`;
      if (page.frxTpSig === sig) return;
      page.frxTpSig = sig;
      for (const r of rows) {
        r.li.classList.toggle('frx-tp-finished', r.finished && !r.ready); // finished: faded (also with no line)
        rowLine(r.li, 'frx-tp-line', opt('temple', 'lines') ? listLine(r) : ''); // core: a line under the name
      }
      const rank = (r) => (r.ready ? 0 : r.finished ? 3 : r.canFinish ? 1 : 2);
      const info = new Map(rows.map((r) => [r.li, r]));
      const cmp = opt('temple', 'sort') ? (x, y) => {
        const a = info.get(x);
        const b = info.get(y);
        return rank(a) - rank(b) || (b.done / b.total) - (a.done / a.total);
      } : null;
      const byList = new Map();
      for (const r of rows) byList.set(r.li.parentElement, [...(byList.get(r.li.parentElement) || []), r.li]);
      for (const lis of byList.values()) reorderRows(lis, cmp);
      page.querySelectorAll('.frx-tp-summary').forEach((el) => el.remove());
      const secret = rows.filter((r) => r.secret);
      const secretTitle = titleBlock(page, /^\s*Secret Chains\s*$/i);
      if (opt('temple', 'summary') && secret.length && secretTitle) {
        const doneN = secret.filter((r) => r.finished).length;
        const togo = secret.reduce((n, r) => n + Math.max(0, r.total - r.done), 0);
        const can = secret.filter((r) => !r.finished && r.canFinish).length;
        const bits = [`<b>${doneN} / ${secret.length}</b> certificates`];
        if (togo) bits.push(`<b>${num(togo)}</b> ${plural(togo, 'crop')} to go`);
        if (can) bits.push(`<b class="frx-c-good">${can} you can finish</b>`);
        secretTitle.insertAdjacentHTML('beforebegin', `<div class="frx-card frx-tp-summary">${TAG} ${bits.join(SEP)}`
          + `<div class="frx-sub">Finishing ${FACTS['temple.badge']} earns the Certified Farmer badge.</div></div>`); // Library: Temple Secret
      }
      const live = rows.filter((r) => !r.secret && (!r.finished || r.ready));
      const first = page.querySelector('.content-block-title');
      if (opt('temple', 'summary') && live.length && first) {
        const ready = live.filter((r) => r.ready).length;
        const can = live.filter((r) => !r.finished && r.canFinish).length;
        const unseen = live.filter((r) => !r.finished && !r.tiers).length;
        const bits = [`${countText(live.length, 'chain')} in progress`];
        if (ready) bits.push(`<b class="frx-c-warn">${ready} with rewards ready to claim</b>`);
        if (can) bits.push(`<b class="frx-c-good">${can} you can finish</b>`);
        first.insertAdjacentHTML('beforebegin', `<div class="frx-card frx-tp-summary">${TAG} ${bits.join(SEP)}`
          + `${unseen ? `<div class="frx-sub">Open a chain once and its reward steps show here (${unseen} not seen yet).</div>` : ''}`
          + `${invUnseenHtml()}</div>`); // core
      }
    }
    feature({
      id: 'temple',
      category: 'Town', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-tp'],
      name: 'Temple Helper',
      summary: 'Chain progress and amount buttons',
      description: 'On the Temple of Reward, each chain says how many to finish, how many you have and its next reward, with ready and finishable chains first; the Secret Chains also say how many certificates are done and how many crops to go. On a chain\'s page, how many you have and buttons that fill in the amount (Next reward, Finish chain, Max); you still press GO.',
      options: [
        { key: 'lines', label: 'A line under each chain' },
        { key: 'sort', label: 'Ready and finishable chains first' },
        { key: 'summary', label: 'A summary at the top' },
        { key: 'fill', label: 'Amount buttons on a chain\'s page' },
      ],
      css: `
        li.frx-tp-finished { opacity: .6; }
        .frx-tp-fill { font-size: var(--frx-size-body); line-height: 1.8; color: var(--frx-text); white-space: nowrap; }
        .frx-tp-row .item-title { flex: none; }
        .frx-tp-chips { flex: 1 1 auto; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 0; margin: 0 10px;
          font-size: var(--frx-size-body); color: var(--frx-text); }
        .frx-tp-go { white-space: nowrap; }
        /* A phone: the chips get their own full-width line under "Have" and the amount box. */
        @media (max-width: ${PHONE_W}px) {
          .frx-tp-row { flex-wrap: wrap; }
          .frx-tp-row .frx-tp-chips { order: 3; flex-basis: 100%; margin: 4px 0 8px; }
        }
      `,
      init() {
        onInventoryChange(() => pages('temple').forEach((p) => { p.frxTpSig = ''; templeList(p); }));
      },
      scan() {
        pages('temple').forEach((p) => {
          if (opt('temple', 'lines') || opt('temple', 'summary') || opt('temple', 'sort')) invForPage(p, 'Temple opened');
          templeList(p);
        });
        pages('templeitem').forEach(chainPage);
      },
    });
  })();
  (() => {
    const note = (why) => (masteryState().at
      ? foldNote('mastery.note', `Mastery Progress from your ${gameLink('Mastery')} page`, // core: folded on a phone
        `, seen ${esc(when(masteryState().at))}, plus what you've got since.${why ? ` ${why}` : ''} Open ${gameLink('Mastery')} to update.`)
      : `Open ${gameLink('Mastery')} once to see your Mastery Progress here.`);
    const noteBox = (page, before, why = '') => noteAt(page, 'frx-ms-note', before, 'before', note(why)); // core
    function workshop(page) {
      if (page.frxMsSig && sameAsLast(page, 'mastery')) return; // core: the page is as it was (frxMsSig '': new counts)
      const sig = `${masteryState().at}:${Object.keys(masteryState().items).length}:${page.querySelectorAll('li[data-id]').length}`;
      if (page.frxMsSig === sig) return;
      page.frxMsSig = sig;
      page.frxMsTurn = (page.frxMsTurn || 0) + 1; // every shown row is due again
      badges(page);
      const missing = [...page.querySelectorAll('li[data-id]')].some((li) => !masteryInfo(li.dataset.id));
      noteBox(page, page.querySelector('.content-block-title'), missing ? 'Crafts without it haven\'t been made yet.' : '');
    }
    function badges(page) {
      for (const li of page.querySelectorAll('li[data-id]')) {
        if (rowHidden(li) || li.frxMsTurn === page.frxMsTurn) continue;
        const strong = li.querySelector('.item-title strong');
        if (!strong) continue;
        li.frxMsTurn = page.frxMsTurn;
        const html = masteryInfo(li.dataset.id) ? ` · ${masteryHtml(li.dataset.id)}` : '';
        if (page.frxMsTurn === 1 && !strong.querySelector('.frx-ms-line')) { if (html) strong.insertAdjacentHTML('beforeend', `<span class="frx-ms-line">${html}</span>`); } else nameTag(strong, 'frx-ms-line', html);
      }
      page.classList.add('frx-ms-ws');
    }
    function recipe(page) {
      const title = titleBlock(page, /Crafting Recipe/i);
      const list = underTitle(title, '.list-block'); // core
      if (!list) return;
      const sig = masterySig();
      if (page.frxMsRecipeSig === sig) return;
      page.frxMsRecipeSig = sig;
      let shown = 0;
      let rows = 0;
      for (const li of list.querySelectorAll('li')) {
        const a = li.querySelector('a[href*="item.php?id="]');
        const strong = li.querySelector('.item-title strong');
        if (!a || !strong) continue;
        rows += 1;
        const id = hrefId(a);
        const mh = masteryHtml(id); // "No mastery" too, once its page has shown it has none
        if (!nameTag(strong, 'frx-ms-line', mh ? ` · ${mh}` : '', 'after')) continue;
        shown += 1;
        strong.parentElement.classList.add('frx-ms-wrap');
      }
      if (!masteryState().at || shown) noteBox(page, title, shown < rows ? 'Open an ingredient\'s page once to see whether it has mastery.' : '');
      else noteBox(page, null);
    }
    function location(page) {
      const title = titleBlock(page, /Things found here/i);
      if (!title) return;
      const sig = masterySig();
      if (page.frxMsSig === sig) return;
      page.frxMsSig = sig;
      let shown = 0;
      let cells = 0;
      for (const cell of page.querySelectorAll('[class*="col-"]')) {
        const a = cell.querySelector('a[href*="item.php?id="]');
        if (!a) continue;
        cells += 1;
        if (placeHtml(cell, 'frx-ms-cell', cell, 'append', masteryHtml(hrefId(a)))) shown += 1; // core
      }
      if (masteryState().at && !shown) noteBox(page, null);
      else noteBox(page, title, shown < cells ? 'Open an item\'s page once to see whether it has mastery.' : '');
    }
    feature({
      id: 'mastery',
      category: 'Items and mastery', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-ms'],
      name: 'Mastery',
      summary: 'Your mastery against the next target',
      description: 'Shows your mastery count against the next target ("3.1K / 10K", or "Mega Mastered 1.55M" once there\'s none), coloured by the game\'s own tier group (its name is in the tooltip), in the Workshop, under "Things found here" at fishing and exploring spots, for the crop on the farm, and for each ingredient in an item page\'s Crafting Recipe. Taken from the Mastery page and item pages when you open them, and read from the item\'s page right after you craft it; between those, what the game\'s replies show you got is added as you play. It says when your Mastery page was last seen.',
      options: [
        { key: 'workshop', label: 'Workshop' },
        { key: 'location', label: 'Things found here' },
        { key: 'seeds', label: 'On the farm (the line under the seed menu)', needs: 'crops' },
        { key: 'recipe', label: 'An item page\'s Crafting Recipe (each ingredient)' },
      ],
      css: `
        .frx-ms-line { font-size: var(--frx-size-body); font-weight: normal; color: var(--frx-muted); white-space: nowrap; }
        .frx-ms-cell { font-size: var(--frx-under); line-height: 1.3; } /* core: a line under a name */
        .list-block .item-title.frx-ms-wrap { white-space: normal; }
        .list-block .item-title.frx-ms-wrap > strong { white-space: nowrap; }
        .frx-ms-wrap > .frx-ms-line { display: inline-block; margin-left: .25em; } /* inline-block drops its leading space */
        .frx-ms-ws .list-block li[data-id] .item-title { white-space: normal; }
        .frx-ms-ws .frx-ms-line { display: inline-block; margin-left: .25em; }
      `,
      init() {
        onRowsShown((page) => { if (page.dataset.page === 'workshop' && page.frxMsTurn && opt('mastery', 'workshop')) badges(page); }); // core
        onMasteryChange(() => {
          ['workshop', 'location', 'item'].forEach((n) => pages(n).forEach((p) => { p.frxMsSig = ''; p.frxMsRecipeSig = ''; }));
          this.scan();
        });
      },
      scan() {
        if (opt('mastery', 'workshop')) pages('workshop').forEach(workshop);
        if (opt('mastery', 'location')) pages('location').forEach(location);
        if (opt('mastery', 'recipe')) pages('item').forEach(recipe);
      },
    });
  })();
  (() => {
    const KEY = 'workshop';
    const qty = (li) => li.querySelector('input.qty');
    const canCraft = (li) => { const q = qty(li); return q ? Number(q.dataset.max) || 0 : 0; };
    const WAYS = [
      { key: 'name', label: 'Name', words: ['A to Z', 'Z to A'], value: (li) => li.dataset.name || '' },
      { key: 'silver', label: 'Silver', sub: 'what the green button says',
        value: (li) => { const b = li.querySelector('.item-after button'); return b && /\d/.test(b.textContent) ? toCount(b.textContent) : undefined; } },
      { key: 'togo', label: 'Mastery to go', sub: 'to the next tier',
        value: (li) => { const m = masteryInfo(li.dataset.id); return m && m.next ? m.next - m.n : undefined; } }, // core
      { key: 'progress', label: 'Mastery Progress', sub: 'how many you\'ve made',
        value: (li) => { const m = masteryInfo(li.dataset.id); return m ? m.n : undefined; } },
      { key: 'have', label: 'You have', sub: 'the count beside the name',
        value: (li) => { const s = li.querySelector('.item-title strong > span'); return s && /\d/.test(s.textContent) ? toCount(s.textContent) : undefined; } },
      { key: 'can', label: 'Can craft', sub: 'how many, with what you have', value: (li) => (qty(li) ? canCraft(li) : undefined) },
    ];
    const SWITCHES = [
      { key: 'favs', label: 'Sort Favorite Items too' },
      { key: 'first', label: 'Ones you can craft now first' },
    ];
    const lists = (page) => [...page.querySelectorAll('.content-block-title')].map((title) => {
      const block = underTitle(title); // core: the game's block under it
      return { title, rows: block ? [...block.querySelectorAll('li[data-id]')] : [], favs: /Favorite/i.test(title.textContent) };
    }).filter((l) => l.rows.length);
    function sortPage(page, force = false) {
      const s = sortChosen(KEY); // core
      const sig = JSON.stringify(s);
      for (const list of lists(page)) {
        if (!list.favs && !list.title.querySelector('.frx-sort-at')) list.title.insertAdjacentHTML('beforeend', `<span class="frx-sort-at">${sortButton(KEY)}</span>`); // core
        const block = list.rows[0].parentNode;
        if (!force && block.frxSortSig === sig) continue;
        block.frxSortSig = sig;
        let cmp = list.favs && !s.favs ? null : sortCompare(KEY); // core; null: the game's order
        if (s.first && !(list.favs && !s.favs)) {
          const by = cmp;
          cmp = (a, b) => (canCraft(b) > 0) - (canCraft(a) > 0) || (by ? by(a, b) : 0);
        }
        reorderRows(list.rows, cmp); // core: stable, the game's order within ties
      }
    }
    const HIDES = [
      { key: 'hidefull', words: 'Inv Full' },
      { key: 'hidemissing', words: 'Missing Res' },
    ];
    function hideRows(page) {
      const rows = lists(page).flatMap((l) => l.rows);
      if (!rows.length) return;
      const says = rows.map((li) => ((li.querySelector('.item-after .button, .item-after button') || {}).textContent || '').trim());
      const on = HIDES.filter((h) => opt('workshop-sort', h.key)).map((h) => h.words);
      hideRowsBy(page, rows, (li, i) => on.includes(says[i])); // core
      hideButtons(page, HIDES.map((h) => says.filter((s) => s === h.words).length));
    }
    function hideButtons(page, counts) {
      const html = `<span class="frx-lead">Hide:</span>${HIDES.map((h, i) => {
        const on = opt('workshop-sort', h.key);
        // core's option chip; no check mark: the same width on or off, so it fits the bar at 1209 wide
        return optionChip('workshop-sort', h.key, h.words, { cls: 'frx-ws-hide', tip: on ? `${num(counts[i])} hidden. Tap to show them again` : `Hides the ${countText(counts[i], 'item')} that ${plural(counts[i], 'says', 'say')} ${h.words}` });
      }).join('')}`;
      placeInBar(page, html, lists(page)[0].title, () => hideRows(page)); // core
    }
    feature({
      id: 'workshop-sort',
      arranges: true, // sorts and hides the rows (core: runs before the features that draw on them)
      category: 'Items and mastery', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-sort-at', 'frx-ws'],
      name: 'Workshop Sort',
      summary: 'Sort the Workshop\'s list, and hide what you can\'t craft now',
      description: 'Adds a "Sort" button to the Workshop\'s "Craftable Items" line. It opens a box where you choose what to sort the list by (the game\'s order, Name, Silver, Mastery to go, Mastery Progress, You have, Can craft), lowest or highest first, whether Favorite Items are sorted too, and whether the ones you can craft now come first. Your choice is remembered. Two buttons at the top left hide the items whose button says "Inv Full" or "Missing Res". It only changes the order of the game\'s own rows, or hides them, and makes no requests to the game.',
      options: HIDES.map((h) => ({ key: h.key, label: `Hide items that say "${h.words}" (also a button on the Workshop)`, default: false })),
      css: `
        .frx-ws-hide { margin: 0; padding: 3px 10px; font-size: var(--frx-size-note); }
      `,
      init() {
        onWindowChange(() => pages('workshop').forEach(hideRows)); // core
        sortMenu({ key: KEY, title: 'Sort the Workshop', ways: WAYS, switches: SWITCHES, apply: () => pages('workshop').forEach((p) => sortPage(p, true)) }); // core
      },
      optionTapped() { pages('workshop').forEach(hideRows); },
      scan() {
        for (const p of pages('workshop')) {
          if (sameAsLast(p, 'workshop-sort', `${pageShown(p)}|${JSON.stringify(sortChosen(KEY))}|${HIDES.map((h) => opt('workshop-sort', h.key))}`)) continue;
          sortPage(p);
          hideRows(p);
        }
      },
    });
  })();
  (() => {
    const charmOf = (name) => (MINES[name] || {}).charm;
    const nextFloor = (name, floor) => (REWARD_FLOORS[name] || []).find((f) => f > floor);
    const floors = mineFloors;
    const nextHtml = (name, floor, left = true) => {
      const next = nextFloor(name, floor);
      if (!next) return '';
      return `Next rewards at <b class="frx-nw">${num(next)} Floors</b>${left ? ` <span class="frx-nw">(<b>${num(next - floor)}</b> left)</span>` : ''}`;
    };
    function mineList(page) {
      const showCharms = opt('mining', 'charms');
      if (showCharms) invForPage(page, 'Mines opened'); // Charms Active are inventory counts
      for (const li of page.querySelectorAll('.list-block li')) {
        const title = li.querySelector('.item-title');
        const after = li.querySelector('.item-after');
        const m = after && after.textContent.match(/Floor\s+([\d,]+)/i);
        if (!title || !m) continue;
        const floor = toCount(m[1]);
        const name = title.firstChild && title.firstChild.textContent.trim();
        const charms = showCharms && charmOf(name) !== undefined ? invCount(charmOf(name)) : undefined;
        const parts = [opt('mining', 'list') ? nextHtml(name, floor) : '',
          charms !== undefined ? `<span class="frx-nw"><b>${num(charms)}</b> ${plural(charms, 'Charm')} Active</span>` : ''].filter(Boolean); // core: plural
        if (rowLine(li, 'frx-mine-line', parts.join(SEP))) {
          title.classList.add('frx-mine-wrap'); // the game's title line doesn't wrap; on a phone it would run under "Floor 276"
        }
      }
    }
    function rewardsLink(page) {
      const a = page.querySelector('a[href*="rewards.php?type=Mining"]');
      const after = a && a.querySelector('.item-after');
      if (!after) return;
      const id = hrefId(a);
      const floor = floors()[id];
      const left = page.dataset.page === 'mining';
      const game = [...after.childNodes].filter((n) => !(n.classList && n.classList.contains('frx-mine-next'))).map((n) => n.textContent).join(' ');
      const html = /\bnext\b/i.test(game) || floor === undefined || Number.isNaN(floor) ? '' : nextHtml(placeNameOf('mine', id), floor, left); // core: the mine's name from its id
      if (placeHtml(after, 'frx-mine-next', after, 'append', html, 'span')) a.classList.add('frx-mine-link'); // core
    }
    feature({
      id: 'mining',
      category: 'Explore, fish and mine', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-mine'],
      name: 'Mining',
      summary: 'Next reward floors and charms',
      description: 'On the Mines list, each mine\'s next floor rewards (and how many floors are left) and its Charms Active; on a mine and its location page, the "Mining Floor Rewards" link says where the next rewards are, where the game\'s link doesn\'t say it already. Reward floors from the Library; charms from your inventory, read with the page.',
      options: [
        { key: 'list', label: 'Mines list: each mine\'s next rewards floor' },
        { key: 'charms', label: 'Mines list: each mine\'s Charms Active' },
        { key: 'link', label: 'A mine and its location page: next rewards on the "Mining Floor Rewards" link' },
        { key: 'tight', label: 'A mine: a little less space between the game\'s parts (above and below the grid, and at the bottom); on a phone, slim lines above and below the grid' },
      ],
      css: `
        /* (The mine's tighter spacing, option "tight", is core's: tightPage, rules in core's CSS.) */
        .frx-mine-line .frx-nw, .frx-mine-next .frx-nw { white-space: nowrap; }
        .list-block .item-title.frx-mine-wrap { white-space: normal; }
        .frx-mine-next { font-size: var(--frx-size-small); color: var(--frx-text); white-space: nowrap; }
        /* The location page's link has a bigger title: on a phone the next rewards drop below it instead of overlapping. */
        .list-block a.frx-mine-link .item-inner { flex-wrap: wrap; column-gap: 8px; }
        .list-block a.frx-mine-link .item-after { margin-left: auto; }
      `,
      init() {
        onInventoryChange(() => pages('mine').forEach(mineList));
      },
      scan() {
        tightPage('mining', opt('mining', 'tight')); // core
        if (opt('mining', 'list') || opt('mining', 'charms')) pages('mine').forEach(mineList);
        if (opt('mining', 'link')) {
          pages('mining').forEach(rewardsLink);
          [...pages('location')].filter((p) => p.querySelector('a[href*="rewards.php?type=Mining"]')).forEach(rewardsLink);
        }
      },
    });
  })();
  (() => {
    const idIn = rowItemId; // core: a row's item id (its amount box, else its item link)
    const pageId = (page) => Number(pageQuery(page).id) || 0; // core
    const partLine = (p) => {
      if ((partHave(p) || 0) > 0) return '';
      const next = partNextHtml(p);
      return `${howHtml(p)}${next ? ` · ${next}` : ''}`;
    };
    const setLine = (row, html) => rowLine(row, 'frx-goal-line', html);
    const setCard = (page, before, html) => placeHtml(page, 'frx-goal-card frx-card', before, 'before', html); // core
    const finishHtml = (g) => (g.finish ? `<div class="frx-goal-next">${esc(g.finish)}${g.finishQuest && fullSteps() ? ` · ${questStep(g.finishQuest)}` : ''}</div>` : '');
    function goalPage(page, g) {
      const title = titleBlock(page, /Crafting Recipe/i);
      const head = `${TAG} ${goalCountHtml(g) ? `<b>${goalCountHtml(g)}</b> · ` : ''}opens ${esc(g.opens)}.`;
      if (title) {
        const list = underTitle(title, '.list-block'); // core
        for (const li of (list ? list.querySelectorAll('li') : [])) {
          const p = g.parts.find((x) => x.id === idIn(li));
          if (p) setLine(li, partLine(p));
        }
        setCard(page, title, `${head}${finishHtml(g)}`
          + '<div class="frx-sub">Under each part you don\'t have yet: where it comes from and your next step.</div>');
        return;
      }
      const rows = g.parts.map((p) => {
        const it = item(p.id);
        const have = (partHave(p) || 0) > 0;
        return `<div class="frx-goal-part${have ? ' is-have' : ''}">${it && it.img ? itemIcon(p.id, 'frx-goal-pic') : ''}<b>${esc(itemName(p.id))}</b>`
          + `${have ? ' · you have it' : ` · ${partLine(p)}`}</div>`;
      }).join('');
      const about = titleBlock(page, /Item Details/i) || page.querySelector('.content-block-title');
      setCard(page, about, `${head}${rows}${finishHtml(g)}`);
    }
    function partPage(page, g, p) {
      const have = (partHave(p) || 0) > 0;
      const count = goalCountHtml(g);
      const lead = g.item
        ? `Part of the ${itemLink(g.item, esc(g.name))}${count ? ` (<b>${count}</b>)` : ''}, which opens ${esc(g.opens)}.`
        : `This opens ${esc(g.opens)}.`;
      const said = !g.item && !have && (p.how || '').includes(goalPlace(g));
      const html = said ? `${TAG} ${partLine(p)}`
        : `${TAG} ${lead}<div class="frx-goal-next">${have ? 'You have it.' : partLine(p)}</div>`;
      setCard(page, titleBlock(page, /Item Details/i) || page.querySelector('.content-block-title'), html);
    }
    function itemPages() {
      for (const page of pages('item')) {
        if (!onScreen(page)) continue; // core
        const hit = goalOf(pageId(page));
        if (!hit) continue;
        if (hit.goal.item === pageId(page) || hit.goal.place) noteLooked(hit.goal);
        invForPage(page, `${hit.goal.name} item page opened`);
        if (!hit.part && opt('goals', 'goalpage')) goalPage(page, hit.goal);
        if (hit.part && opt('goals', 'partpage')) partPage(page, hit.goal, hit.part);
      }
    }
    function shopPages() {
      if (!opt('goals', 'shops')) return;
      for (const [page, rows] of openShops()) {
        let any = false;
        for (const [li, id] of rows) {
          const hit = goalOf(id);
          if (!hit || !hit.part) continue;
          any = true;
          const count = goalCountHtml(hit.goal);
          setLine(li, `<span class="frx-goal-tag">${esc(hit.goal.name)}</span>${count ? ` · ${count}` : ''} · opens ${esc(hit.goal.opens)}`);
        }
        if (any) invForPage(page, `${page.dataset.page} opened`);
      }
    }
    function town() {
      for (const page of pages('town')) {
        for (const g of GOALS.filter((x) => x.place)) {
          const a = [...page.querySelectorAll('a[href*="wiki.php?page="]')].find((x) => (x.querySelector('.item-title') || x).textContent.trim().startsWith(g.place));
          const li = a && a.closest('li');
          if (!li) continue;
          setLine(li, goalComplete(g) ? '' : unlockChip(g)); // goals.js
        }
      }
    }
    function lockedRowChips(page) {
      for (const { li, id } of lockedRows(page)) {
        const hit = goalOf(id);
        const g = hit && (hit.goal.item === id || hit.goal.place) ? hit.goal : null;
        setLine(li, g ? unlockChip(g, goalLooked(g) ? `How to get ${theName(itemName(id))}` : 'How to unlock') : '');
      }
    }
    function cookbook(page) {
      for (const li of page.querySelectorAll('li[data-id]')) {
        const missing = /^\s*Missing Recipe/i.test((li.querySelector('.item-after') || {}).textContent || '');
        const g = missing && opt('goals', 'recipes') ? recipeGoal(li.dataset.id) : null;
        setLine(li, g ? unlockChip(g, goalLooked(g) ? `How to get ${theName(itemName(g.parts[0].id))}` : 'How to unlock') : '');
      }
    }
    function infoPage(page) {
      const q = pageQuery(page);
      const kind = PLACE_TYPES[q.type];
      const name = kind && placeNameOf(kind, q.id);
      const g = name && placeLocked(kind, name) && goalForPlace(name);
      noteAt(page, 'frx-goal-howto', titleBlock(page, /Things found here/i), 'before', g && !goalComplete(g) ? unlockChip(g) : ''); // core: the tag comes with it
    }
    feature({
      id: 'goals',
      category: 'Townsfolk and quests', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-goal'],
      name: 'Unlock Goals',
      summary: 'Where each part of an unlock comes from',
      description: 'Account unlocks (the Swamp Puzzle\'s pieces for the Sinking Swamp, the Cursed Effigy for the Temple\'s Secret Chains, and every place that opens with an item, such as House of Cards and Gary\'s Crushroom): where each part comes from, links to where you get it, and your next step with your progress (which quest of a questline you\'re on, whether a shop has it this week, what has to be unlocked first), on their item pages, in shops and in Town, from the game\'s Library.',
      options: [
        { key: 'steps', label: 'Full next steps: your progress, which quest you\'re on, shop stock, what to unlock first (off: just where each part comes from, with links)' },
        { key: 'goalpage', label: 'On the goal\'s item page (e.g. Swamp Puzzle): each part\'s source and your next step' },
        { key: 'partpage', label: 'On a part\'s item page (e.g. Piece 04)' },
        { key: 'shops', label: 'In every shop: which unlock an item on sale is for' },
        { key: 'town', label: 'In Town: a "How to unlock" button on a place that\'s still locked (e.g. House of Cards)' },
        { key: 'howto', label: 'On a "???" place in Explore and Go Fishing, and on a locked place\'s page: "How to unlock" buttons' },
        { key: 'recipes', label: 'In My Cookbook: a "How to unlock" button on each missing recipe' },
      ],
      css: `
        .frx-goal-line { margin: 2px 0; } /* core's rowLine */
        .frx-goal-next { margin-top: 6px; font-size: var(--frx-size-body); line-height: 1.45; color: var(--frx-text); }
        .frx-goal-tag { font-weight: bold; color: var(--frx-gold); }
        .frx-goal-part { margin: 6px 0 0; font-size: var(--frx-size-note); line-height: 1.45; }
        .frx-goal-part img { width: 22px; height: 22px; vertical-align: middle; margin-right: 6px; }
        .frx-goal-part.is-have { opacity: .6; }
        /* How to unlock pages (goals.js): each part a folded card, its label left and its state right. */
        .frx-unlock-crumb { margin: 10px 15px 0; font-size: var(--frx-size-note); color: var(--frx-text); }
        .frx-unlock-top { margin: 10px 10px 0; padding: 10px 15px; }
        .frx-unlock-part { margin: 6px 10px 0; background: var(--frx-surface); border-radius: 6px; border-left: 3px solid var(--frx-tag-border); }
        .frx-unlock-part.is-have { opacity: .6; }
        .frx-unlock-head { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; padding: 9px 12px; cursor: pointer; font-size: var(--frx-size-body); }
        .frx-unlock-what { flex: 1; min-width: 180px; }
        .frx-unlock-state { font-size: var(--frx-size-note); text-align: right; }
        .frx-unlock-body { padding: 8px 15px 12px; border-top: 1px solid var(--frx-border-soft); font-size: var(--frx-size-body); line-height: 1.5; }
        .frx-unlock-body > div + div { margin-top: 6px; }
        .frx-unlock-nest { margin-top: 8px; padding: 8px 10px; border: 1px dashed var(--frx-tag-border); border-radius: 6px; background: var(--frx-tag-bg); }
        .frx-unlock-nest .frx-chip { margin-left: 6px; }
        .frx-unlock-tools { margin: 14px 15px 0; }
        .frx-goal-howto { margin: 8px 15px; }
      `,
      init() {
        const redo = () => { itemPages(); shopPages(); if (opt('goals', 'town')) town(); };
        onInventoryChange(redo);
        onQuestsChange(redo);
      },
      scan() {
        itemPages();
        shopPages();
        if (opt('goals', 'town')) town();
        if (opt('goals', 'howto')) {
          pages('explore').forEach(lockedRowChips);
          pages('fish').forEach(lockedRowChips);
          pages('location').forEach(infoPage);
        }
        pages('cookbook').forEach(cookbook);
        document.querySelectorAll('.page[data-page^="frx-unlock-"]').forEach((p) => applyFolds(p));
      },
    });
  })();
  (() => {
    let run = store.get('adventures.run', null);
    let lastEl = null; // the step page the guide last looked at (this page load only)
    const endOf = (r) => (ADVENTURES[r.story] || { e: [] }).e[r.e];
    const save = () => store.set('adventures.run', run);
    if (run && !(endOf(run) && endOf(run).n === run.name)) { run = null; save(); } // the Library's list changed under it: cleared for good
    const doneAll = () => store.get('adventures.done', {});
    let byGame = ''; // the last page's answer, for the Debug report
    function finishedByGame(page, adv, text) {
      const title = titleBlock(page, /^\s*Remaining Rewards\s*$/i);
      const card = underTitle(title, '.card'); // core
      const left = card && [...card.querySelectorAll('a[href^="item.php?id="]')].map((a) => {
        const m = ((a.nextElementSibling || {}).textContent || '').match(/\(x([\d,]+)\)/);
        return [hrefId(a), m ? toCount(m[1]) : 0];
      });
      const done = new Set();
      const pools = [];
      for (const [k, re] of [['g', /([\d,]+)\s*\/\s*([\d,]+)\s*Good Endings/i], ['b', /([\d,]+)\s*\/\s*([\d,]+)\s*Bad Endings/i]]) {
        const m = re.exec(text);
        if (!m) continue;
        const n = toCount(m[1]);
        const pool = adv.e.map((e, i) => [e, i]).filter(([e]) => (e.k || (e.r ? 'g' : '')) === k);
        pools.push([k, n, pool.map(([, i]) => i)]);
        if (!n) continue;
        const same = pool.length === toCount(m[2]); // the Library lists as many as the game
        if (same && n === pool.length) { pool.forEach(([, i]) => done.add(i)); continue; }
        if (!left || k !== 'g') continue; // only good endings have rewards
        const gives = (id) => pool.reduce((sum, [e]) => sum + (e.r || []).filter(([x]) => x === id).length, 0);
        const onList = (id) => left.filter(([x]) => x === id);
        const gone = ([id, a]) => onList(id).length < gives(id) && !onList(id).some(([, b]) => b === a);
        const got = pool.filter(([e]) => (e.r || []).some(gone));
        if (got.length > n) continue; // the two sources don't agree: nothing said
        const rest = pool.filter((p) => !got.includes(p) && !(p[0].r || []).some(([id]) => onList(id).length >= gives(id)));
        const all = same && got.length + rest.length === n ? [...got, ...rest] : got;
        all.forEach(([, i]) => done.add(i));
      }
      byGame = `${adv.n}: ${pools.map(([k, n, at]) => `${n} ${k === 'g' ? 'good' : 'bad'} of ${at.length} listed`).join(', ') || 'no counts'}; finished: ${[...done].map((i) => adv.e[i].n).join(', ') || 'none named'}; rewards left: ${left ? left.map(([id, a]) => `${itemName(id)} x${a}`).join(', ') || 'none' : 'no list'}`;
      return { done, pools };
    }
    const stepsOf = (r) => storySteps(r.set && endOf(r).alt ? endOf(r).alt[1] : endOf(r).s);
    const setText = (e, set) => (e.alt ? ` (${set ? 'with' : 'without'} ${itemName(e.alt[0])} in inventory)` : '');
    const nextAct = (steps, i) => { while (i < steps.length && storyNote(steps[i])) i += 1; return i; };
    const notesAt = (steps, idx) => {
      const out = [];
      for (let j = Math.min(idx, steps.length) - 1; j >= 0 && storyNote(steps[j]); j -= 1) out.unshift(steps[j]);
      return out;
    };
    const actCount = (steps) => steps.filter((s) => !storyNote(s)).length;
    const stepNo = (steps, idx) => actCount(steps.slice(0, idx)) + 1;
    const said = (s) => (s[0] === '=' ? `"${esc(storyStepText(s))}"` : esc(storyStepText(s)));
    function turnOn(story, e, set) {
      const end = (ADVENTURES[story] || { e: [] }).e[e];
      if (!end) return;
      run = { tok: Date.now(), story, e, name: end.n, set: !!(set && end.alt), idx: 0, key: '', choices: [], marked: '',
        pend: false, noted: -1, off: null, skipped: 0 };
      run.idx = nextAct(stepsOf(run), 0);
      save();
    }
    function arrive(step) {
      const steps = stepsOf(run);
      if (step.key === 'start') { // "Start this Story": the path from its first step
        Object.assign(run, { idx: nextAct(steps, 0), off: null, noted: -1, skipped: 0, last: false });
        return;
      }
      if (!lastEl && step.key === run.key) return; // the page was reloaded: the same step
      const pressed = run.choices.find(([k]) => k === step.key);
      if (!pressed) { if (step.key !== run.key) run.off = { lost: true }; return; }
      if (run.off) return;
      if (run.marked && pressed[0] === run.marked) {
        if (!run.bridge) run.idx = nextAct(steps, run.idx + 1); // (a step the Library leaves out: still at the same one)
        return;
      }
      const next = nextAct(steps, run.idx + 1);
      if (!run.marked && steps[next] && !storyChoice(step, steps[run.idx]) && storyChoice(step, steps[next])) {
        Object.assign(run, { idx: next, skipped: run.skipped + 1 });
        return;
      }
      const want = steps[run.idx];
      const aside = !run.marked || (want[0] === '=' ? run.pend : !storyDir(sameWords(pressed[1])));
      if (aside) run.noted = run.idx;
      else run.off = { no: stepNo(steps, run.idx), was: said(want), pressed: pressed[1] };
    }
    function wipe(page) {
      if (!page.frxAdvMsg) placeHtml(page, 'frx-adv-guide', null, 'before', '');
      page.querySelectorAll('.frx-adv-go').forEach((li) => li.classList.remove('frx-adv-go'));
      page.querySelectorAll('.frx-adv-step').forEach((el) => el.remove());
    }
    const guideCard = (page, html, warn) => {
      const title = page.querySelector('.content-block-title');
      const cards = page.querySelectorAll('.card:not(.frx-card)');
      const el = placeHtml(page, 'frx-adv-guide frx-card', title || cards[cards.length - 1], title ? 'before' : 'after', html);
      if (el) el.classList.toggle('is-warn', !!warn);
    };
    const OFF_CHIP = '<a href="javascript:;" class="frx-chip frx-act" data-frx-adv="off">Turn off</a>';
    function finishRun(ticked, why) {
      const e = endOf(run);
      const name = `${esc(e.n)}${esc(setText(e, run.set))}`;
      if (ticked) {
        const all = doneAll();
        all[run.story] = { ...(all[run.story] || {}), [e.n]: Date.now() };
        store.set('adventures.done', all);
      }
      run = null;
      save();
      return ticked ? `${TAG}<b class="frx-c-good">Guide finished</b> · ${name} · every step is done. The guide is off again.`
        : `${TAG}<b>Guide off</b> · ${name} · ${why} The guide is off again; "Guide me" on the adventure's page starts it over.`;
    }
    const lastPress = (key) => {
      if (!run || run.off || run.skipped || run.bridge || !run.marked || key !== run.marked) return;
      if (nextAct(stepsOf(run), run.idx + 1) >= stepsOf(run).length) { run.last = true; save(); }
    };
    function leftOut(step, steps) {
      if (step.choices.length === 1) return step.choices[0];
      if (step.key !== 'start' || run.idx !== nextAct(steps, 0)) return null;
      const short = ADVENTURES[run.story].e.map((x) => storySteps(x.s).filter((s) => !storyNote(s))).filter((s) => s.length === 1).map(([s]) => storyChoice(step, s));
      const on = step.choices.filter((c) => !short.includes(c));
      return on.length === 1 ? on[0] : null;
    }
    function drawStep(page, step) {
      const adv = ADVENTURES[run.story];
      const e = endOf(run);
      const steps = stepsOf(run);
      const total = actCount(steps);
      const want = steps[run.idx];
      const ended = !step.choices.length;
      const fits = !run.off && !ended && want ? storyChoice(step, want) : null;
      const bridge = !run.off && !ended && want && !fits ? leftOut(step, steps) : null;
      const match = fits || bridge;
      const notes = run.off || run.noted === run.idx ? [] : notesAt(steps, run.idx);
      const before = JSON.stringify(run);
      Object.assign(run, { key: step.key, choices: step.choices.map((c) => [c.key, c.text]), marked: match ? match.key : '', bridge: !!bridge, pend: notes.length > 0 });
      if (JSON.stringify(run) !== before) save();
      page.frxAdvRun = JSON.parse(JSON.stringify(run));
      const no = Math.min(stepNo(steps, run.idx), total);
      for (const c of step.choices) {
        const li = c.li || c.a;
        li.classList.toggle('frx-adv-go', c === match);
        placeHtml(li, 'frx-adv-step frx-chip', c.a.querySelector('.item-inner') || c.a, 'append',
          c !== match ? '' : bridge ? '<i>➜</i> The way on' : `<i>➜</i> Step ${num(no)} of ${num(total)}`, 'span');
      }
      const name = `${esc(e.n)}${esc(setText(e, run.set))}`;
      const again = `<a class="frx-link" href="storylaunch.php?id=${run.story}">${esc(adv.n)}</a> starts the story again.`;
      const sub = (html) => `<div class="frx-sub">${html}</div>`;
      if (ended) {
        const ticked = !run.off && run.idx >= steps.length && !run.skipped;
        const why = run.off ? `The story ended ${run.off.lost ? 'after the guide lost its place' : 'off the path'}, so this ending isn't ticked.`
          : run.idx >= steps.length ? 'The story has ended. It isn\'t ticked, because a step you said you\'d done yourself couldn\'t be checked.'
            : `The story ended at step ${num(no)} of ${num(total)} of the path (${said(want)}), so this ending isn't ticked.`;
        const did = ticked ? 'finished' : `ended, not ticked (${run.off ? 'off the path' : `step ${no} of ${total}`})`;
        page.frxAdvMsg = finishRun(ticked, why);
        guideCard(page, page.frxAdvMsg, !ticked);
        return did;
      }
      if (run.off) {
        guideCard(page, run.off.lost
          ? `${TAG}<b class="frx-c-warn">Guide: lost its place</b> · ${name} ${OFF_CHIP}${sub(`The guide follows a story from its start, and this step wasn't reached from one it saw. ${again}`)}`
          : `${TAG}<b class="frx-c-warn">Guide: off the path</b> · ${name} ${OFF_CHIP}${sub(`Step <b>${num(run.off.no)}</b> was <b>${run.off.was}</b>; you pressed <b>"${esc(run.off.pressed)}"</b>. Nothing is marked from here. ${again}`)}`
            + sub(`<a href="javascript:;" class="frx-chip frx-act" data-frx-adv="resume">I'm back at step ${num(run.off.no)}</a>`), true);
        return run.off.lost ? 'lost its place' : `off the path at step ${run.off.no}`;
      }
      const lines = notes.map((n) => sub(n === '(!'
        ? `<b class="frx-c-warn">The Library says a special action is needed here</b> (it doesn't say which)${match ? ', before the marked choice' : ''}.`
        : `<b class="frx-c-warn">The Library says here:</b> ${esc(storyStepText(n))}`));
      let did = `step ${no} of ${total}: `;
      if (!want) {
        lines.push(sub('Every step of the path is done.'));
        did = 'every step done';
      } else if (bridge) {
        lines.push(sub(`The Library leaves this one out. Its next step is <b>${said(want)}</b>.`));
        did += `left out by the Library, marked "${match.text}"`;
      } else if (match) {
        if (storyLoose(match, want)) lines.push(sub(`The Library calls it <b>${said(want)}</b>.`)); // core
        let row = 1;
        while (steps[run.idx + row] === want) row += 1;
        if (row > 1) lines.push(sub(`<b>${said(want)}</b> is marked: <b>${num(row)}</b> in a row from here.`));
        did += `marked "${match.text}"`;
      } else {
        lines.push(sub(`The Library's next step is <b>${said(want)}</b>. No choice below ${want[0] === '=' ? 'clearly has those words' : 'says just that'}, so none is marked. `
          + '<a href="javascript:;" class="frx-chip frx-act" data-frx-adv="skip">I\'ve done this step</a>'));
        did += `no choice for ${storyStepText(want)}`;
      }
      guideCard(page, `${TAG}<b>Guide ON</b> · ${name} · ${want ? `step <b>${num(no)} / ${num(total)}</b>` : `<b>${num(total)} / ${num(total)}</b> steps`}`
        + ` · ${libraryTab(adv.lib, 'Library')} ${OFF_CHIP}${lines.join('')}`, !match && !!want);
      return did;
    }
    function stepPage(page) {
      const step = storyStep(page);
      if (!step.id) return;
      for (const c of step.choices) (c.li || c.a).classList.toggle('frx-adv-been', c.reached);
      let did = 'guide off';
      if (!run || run.story !== step.id) {
        wipe(page);
      } else {
        if (!page.frxAdvRun || page.frxAdvRun.tok !== run.tok) arrive(step);
        else if (page !== lastEl) { run = JSON.parse(JSON.stringify(page.frxAdvRun)); save(); } // Back to a step in the view
        lastEl = page;
        did = drawStep(page, step);
      }
      if (page.frxAdvLogged) return;
      page.frxAdvLogged = true;
      logPush('debug.stories', { at: Date.now(), id: step.id, key: step.key, choices: step.choices.map((c) => c.text), guide: did }, 40);
    }
    function actHtml(sid, e, i, on) {
      const have = e.alt ? invCount(e.alt[0]) : undefined;
      const go = (label, s) => `<a href="javascript:;" class="frx-chip frx-act" data-frx-adv="guide" data-frx-story="${sid}" data-frx-e="${i}" data-frx-set="${s ? 1 : 0}">${label}</a>`;
      return on ? OFF_CHIP
        : e.alt && have === undefined ? go(`Guide me (with ${esc(itemName(e.alt[0]))})`, true) + go('Guide me (without)', false)
          : go('Guide me', !!(e.alt && have > 0));
    }
    function wantHtml(sid, adv, want, here) {
      const rows = adv.e.map((e, i) => [e, i, (e.r || []).find(([id]) => id === want)]).filter((r) => r[2]);
      if (!rows.length) return '';
      return `<div class="frx-sub frx-adv-want">You came for ${itemChip(want, esc(itemName(want)))}`
        + `${rows.map(([e, i, r]) => `<div class="frx-sub"><b>${esc(e.n)}</b> gives <b>${num(r[1])}</b>${here && run.e === i ? ' · <b class="frx-c-good">guiding</b>' : ''} ${actHtml(sid, e, i, here && run.e === i)}</div>`).join('')}</div>`;
    }
    function rowHtml(sid, e, i, ctx) {
      const on = ctx.here && run.e === i;
      const have = e.alt ? invCount(e.alt[0]) : undefined;
      const set = on ? run.set : !!(e.alt && have > 0);
      const n = actCount(storySteps(set ? e.alt[1] : e.s));
      const kind = /\b(good|bad)\b/i.test(e.n) ? '' : e.k === 'g' ? ' · Good ending' : e.k === 'b' ? ' · Bad ending' : '';
      const bits = [`<b>${esc(e.n)}</b>${kind}`, `<b>${num(n)}</b> ${n === 1 ? 'step' : 'steps'}`];
      if (on) bits.push('<b class="frx-c-good">guiding</b>');
      const finished = !!ctx.done[e.n] || ctx.game.has(i);
      if (ctx.done[e.n]) bits.push(`with the guide, ${dateText(ctx.done[e.n])}`);
      const subs = (e.w || []).map((w) => `<div class="frx-sub"><span class="frx-lead">Library:</span> ${esc(w)}</div>`);
      if (e.alt) {
        subs.push(`<div class="frx-sub">${have === undefined
          ? `The Library gives two sets of directions: with ${itemLink(e.alt[0])} in your inventory, and without.`
          : `<span class="frx-lead">Have</span> <b>${num(have)}</b> ${itemLink(e.alt[0])}: the Library's directions ${have > 0 ? 'with' : 'without'} it in your inventory.`}</div>`);
      }
      const chip = (id, amt) => itemChip(id, `${num(amt)} ${esc(itemName(id))}`);
      const needed = ctx.unlocks ? (e.r || []).filter(([id]) => goalOf(id)) : [];
      const rest = (e.r || []).filter((r) => !needed.includes(r));
      for (const [id, amt] of needed) {
        const h = invCount(id);
        const g = goalOf(id).goal;
        subs.push(`<div class="frx-sub"><span class="frx-lead">Gives</span> ${chip(id, amt)} <span class="frx-lead">for</span> ${unlockChip(g, `How to unlock ${g.name}`)}`
          + `${h === undefined ? '' : ` <b class="${h > 0 ? 'frx-c-good' : ''}">${num(h)} / 1</b>`}</div>`);
      }
      const count = rest.length + (e.rt ? e.rt.split(', ').length : 0);
      if (ctx.rewards && count) {
        const key = `adventures.r.${sid}.${i}`;
        subs.push(`<div class="frx-sub" data-frx-fold-box="${key}" data-frx-fold-start="${ctx.start(key)}"><span data-frx-fold="${key}">${needed.length ? 'Other rewards' : 'Rewards'} <span class="frx-lead">(${num(count)}, spoiler)</span></span>`
          + ` <span class="frx-fold-body">${rest.map(([id, amt]) => chip(id, amt)).join('')}${e.rt ? esc(e.rt) : ''}</span></div>`);
      }
      const act = actHtml(sid, e, i, on);
      const sec = (ctx.adv.sec || []).filter(([at]) => at === i).map(([, t]) => `<div class="frx-sub frx-adv-sec"><span class="frx-lead">Library:</span> ${esc(t)}</div>`).join('');
      const wanted = ctx.want && (e.r || []).some(([id]) => id === ctx.want);
      return `${sec}<div class="frx-adv-end${wanted ? ' is-want' : ''}${finished ? ` is-done${on ? ' is-on' : ''}` : ''}"><div class="frx-adv-what">${finished ? '<b class="frx-adv-tick">✓ Finished</b>' : ''}<span class="frx-adv-rest">${bits.join(SEP)}</span>${subs.join('')}</div><div class="frx-adv-do">${act}</div></div>`;
    }
    function launchPage(page) {
      const sid = Number(pageQuery(page).id) || 0;
      const adv = ADVENTURES[sid];
      const title = titleBlock(page, /^\s*Story Progress\s*$/i);
      const card = underTitle(title, '.card'); // core
      if (!adv || !title) return;
      const unlocks = opt('adventures', 'unlocks') && isOn('goals');
      const counted = [...new Set(adv.e.flatMap((e) => [...(e.alt ? [e.alt[0]] : []), ...(unlocks ? (e.r || []).map(([id]) => id).filter((id) => goalOf(id)) : [])]))];
      if (counted.length) invForPage(page, 'Adventure page opened');
      const here = !!run && run.story === sid;
      const done = doneAll()[sid] || {};
      if (page.frxAdvWant === undefined) page.frxAdvWant = storyWanted(sid); // core
      const want = page.frxAdvWant;
      const text = card ? card.textContent : '';
      const game = [/\/\s*(\d+)\s*Good Endings/i, /\/\s*(\d+)\s*Bad Endings/i].map((re) => Number((re.exec(text) || [])[1]));
      const lib = ['g', 'b'].map((k) => adv.e.filter((e) => e.k === k).length);
      const differs = adv.e.every((e) => e.k) && game.every(Number.isFinite) && (game[0] !== lib[0] || game[1] !== lib[1]);
      const sig = JSON.stringify([run, done, counted.map((id) => invCount(id)), unlocks, opt('adventures', 'rewards'), text]);
      if (page.frxAdvSig === sig && page.querySelector('.frx-adv-pick')) return;
      page.frxAdvSig = sig;
      const reached = finishedByGame(page, adv, text);
      const untold = reached.pools.map(([k, n, at]) => [k, n - at.filter((i) => reached.done.has(i) || done[adv.e[i].n]).length]).filter(([, n]) => n > 0);
      const old = page.querySelector('.frx-adv-pick');
      const open = new Set(old ? [...old.querySelectorAll('[data-frx-fold-box]:not(.is-folded)')].map((b) => b.dataset.frxFoldBox) : []);
      const ctx = { adv, here, done, game: reached.done, unlocks, want, rewards: opt('adventures', 'rewards'), start: (key) => (open.has(key) ? 'open' : 'folded') };
      const listKey = `adventures.list.${sid}`;
      const other = run && !here && ADVENTURES[run.story];
      const total = here ? actCount(stepsOf(run)) : 0;
      const el = placeHtml(page, 'frx-adv-pick frx-card', card || title, 'after',
        `${TAG}<b>Ending guide: ${here ? 'ON' : 'off'}</b>${here ? ` · ${esc(run.name)}${esc(setText(endOf(run), run.set))} · <b>${num(total)}</b> ${total === 1 ? 'step' : 'steps'} ${OFF_CHIP}` : ''}`
        + `${here ? '<div class="frx-sub">Press "Start this Story". On each step the choice to press is marked; nothing is pressed for you.</div>' : ''}`
        + `${other ? `<div class="frx-sub">The guide is on for ${esc(other.n)} (${esc(run.name)}). Picking an ending here moves it.</div>` : ''}`
        + `${want ? wantHtml(sid, adv, want, here) : ''}`
        + `<div data-frx-fold-box="${listKey}" data-frx-fold-start="${ctx.start(listKey)}">`
        + `<div class="frx-sub"><span data-frx-fold="${listKey}">${here ? 'Endings' : 'Pick an ending to be guided to it'} <span class="frx-lead">(${num(adv.e.length)}, spoilers)</span></span>`
        + ` · <a class="frx-link" href="${esc(libraryHref(adv.lib))}">Library: ${esc(adv.lib)}</a></div>`
        + `<div class="frx-fold-body">${adv.src ? `<div class="frx-sub">${esc(adv.src)}</div>` : ''}${(adv.notes || []).map((n) => `<div class="frx-sub"><span class="frx-lead">Library:</span> ${esc(n)}</div>`).join('')}`
        + `${differs ? `<div class="frx-sub">The Library lists <b>${num(lib[0])}</b> good and <b>${num(lib[1])}</b> bad endings; the game counts <b>${num(game[0])}</b> good and <b>${num(game[1])}</b> bad.</div>` : ''}`
        + `${untold.length ? `<div class="frx-sub">You've also finished ${andList(untold.map(([k, n]) => `<b>${num(n)}</b> ${k === 'g' ? 'good' : 'bad'} ${n === 1 ? 'ending' : 'endings'}`))} not marked below: the game doesn't say which.</div>` : ''}`
        + `${adv.e.map((e, i) => rowHtml(sid, e, i, ctx)).join('')}</div></div>`);
      if (!el) return;
      el.classList.toggle('is-on', here);
      applyFolds(el);
    }
    function redraw() {
      pages('storylaunch').forEach(launchPage);
      const step = newest('story');
      if (step) stepPage(step);
    }
    debugInfo(173, 'Adventure guide', () => (run
      ? `on: story ${run.story}, ${run.name}${run.set ? ' (second set of directions)' : ''}, step ${stepNo(stepsOf(run), run.idx)} of ${actCount(stepsOf(run))}`
        + `${run.off ? `, ${run.off.lost ? 'lost its place' : `off the path (pressed "${run.off.pressed}")`}` : ''}${run.skipped ? `, ${run.skipped} steps you said you'd done` : ''}`
      : 'off') + `; endings finished with it: ${Object.entries(doneAll()).map(([s, d]) => `story ${s}: ${Object.keys(d).join(', ')}`).join('; ') || 'none'}; worked out from the game's page: ${byGame || 'no adventure page opened yet'}`);
    debugInfo(174, 'Story steps opened (last 40)', () => store.get('debug.stories', []).map((s) => `\n    ${stampText(s.at)} story ${s.id} step ${s.key}: ${s.choices.map((c) => `"${c}"`).join(', ') || 'no choices'} (${s.guide})`).join('') || 'none');
    feature({
      id: 'adventures',
      category: 'Explore, fish and mine', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-adv'],
      name: 'Adventure Guide',
      summary: 'Pick an ending of a Redbrook Adventure and see which choice to press',
      description: 'On a Redbrook Adventure\'s page, every ending the Library gives, folded so nothing is spoiled: its steps, the Library\'s warnings and its rewards. "Guide me" on one turns the guide on: on each step of the story the choice to press is marked, only when it\'s the one choice with the words of the Library\'s step; otherwise it says what the Library says. Nothing is pressed for you. Endings you\'ve already finished are marked too, from the game\'s own counts and Remaining Rewards.',
      options: [
        { key: 'rewards', label: 'Each ending\'s rewards, folded' },
        { key: 'unlocks', label: 'Rewards an unlock needs, shown outside the fold', needs: 'goals' },
      ],
      css: `
        .frx-adv-pick { border-left: 3px solid var(--frx-tag-border); }
        .frx-adv-pick.is-on, .frx-adv-guide { border-color: var(--frx-tag); border-left: 3px solid var(--frx-tag); background: var(--frx-tag-bg); }
        .frx-adv-guide.is-warn { border-color: var(--frx-warn); background: var(--frx-surface); }
        .frx-adv-end, .frx-adv-sec { margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--frx-border-soft); }
        .frx-adv-end.is-done { box-shadow: inset 3px 0 0 var(--frx-good); padding-left: 10px; }
        .frx-adv-end.is-done:not(.is-on) :is(.frx-adv-rest, .frx-sub, .frx-adv-do) { opacity: .6; }
        .frx-adv-tick { display: inline-block; margin-right: 8px; padding: 0 8px; border-radius: 10px; font-size: var(--frx-size-small);
          color: var(--frx-good); background: var(--frx-good-bg); border: 1px solid var(--frx-good-border); }
        .frx-adv-end.is-want { box-shadow: inset 3px 0 0 var(--frx-tag); padding-left: 8px; } /* the ending you came for */
        .frx-adv-end { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 4px 10px; }
        .frx-adv-what { flex: 1 1 220px; min-width: 0; }
        .frx-adv-do { flex: none; }
        /* The choice to press: the game's own row, tinted the Toolkit's violet, with the step on a chip. */
        li.frx-adv-go { box-shadow: inset 3px 0 0 var(--frx-tag); background: var(--frx-tag-bg); }
        /* A choice to an ending you've already reached: red, so you don't walk into it again. */
        li.frx-adv-been:not(.frx-adv-go) { box-shadow: inset 3px 0 0 var(--frx-bad); }
        li.frx-adv-been:not(.frx-adv-go) .item-title { color: var(--frx-bad) !important; }
        .frx-adv-step { flex: none; margin-left: 8px; font-size: var(--frx-size-small); }
        .frx-adv-step i { font-style: normal; color: var(--frx-tag); }
      `,
      init() {
        document.addEventListener('click', (ev) => {
          const a = ev.target.closest && ev.target.closest('.page[data-page="story"] a[href^="story.php"]');
          if (a) lastPress(storyKey(a.getAttribute('href')));
        }, true);
        onTapped('[data-frx-adv]', (t) => { // core
          const what = t.dataset.frxAdv;
          if (what === 'guide') turnOn(Number(t.dataset.frxStory), Number(t.dataset.frxE), t.dataset.frxSet === '1');
          else if (what === 'off') { run = null; save(); }
          else if (run && what === 'resume') { run.off = null; save(); }
          else if (run && what === 'skip') {
            const steps = stepsOf(run);
            if (run.idx < steps.length) { run.idx = nextAct(steps, run.idx + 1); run.skipped += 1; save(); }
          }
          keepScroll(redraw);
        });
        onInventoryChange(() => pages('storylaunch').forEach(launchPage));
      },
      scan() {
        if (run && run.key && (run.last || run.idx >= stepsOf(run).length)) { // (run.key: a step of it has been seen)
          const sp = screenPage();
          if (sp && sp.dataset.page !== 'story') finishRun(!run.off && !run.skipped, 'You said you\'d done a step yourself, so this ending isn\'t ticked.');
        }
        pages('storylaunch').forEach(launchPage);
        const steps = pages('story');
        if (steps.length) stepPage(steps[steps.length - 1]);
      },
    });
  })();
  (() => {
    dataCheck({
      key: 'passwords', feature: 'hints', option: 'passwords', page: 'popwlog.php', label: 'Password Log',
      why: 'which mailbox passwords you\'ve entered, for the answers at the Post Office',
      status: () => {
        const s = pwState();
        if (!s.at) return { state: 'missing', note: 'Not seen yet' };
        if (pwChanged(s)) return { state: 'old', note: 'Out of date' };
        return { state: 'ok', note: `Seen ${when(s.at)}` };
      },
    });
    function needLine(have, id, name, how) {
      const state = have === undefined ? '' : have > 0 ? ' is-have' : ' is-missing';
      const mark = have === undefined ? '' : have > 0 ? '<i class="fa-solid fa-circle-check"></i> ' : '<i class="fa-solid fa-circle-minus"></i> ';
      return `<div class="frx-hint-need${state}">${mark}${item(id) && item(id).img ? itemIcon(id, 'itemimg') : ''}<b>${esc(name)}</b>: ${how}</div>`;
    }
    const inventoryNote = invUnseenHtml; // core
    const HINTS = [
      {
        option: 'effigy',
        inv: true,
        page: 'temple',
        title: /^\s*Something Strange\s*$/i,
        html() {
          const goal = GOALS.find((g) => g.key === 'effigy');
          const EFFIGY = goal.item;
          const parts = goal.parts.map((p) => {
            const next = partNextHtml(p);
            return [p.id, itemName(p.id), `${howHtml(p)}${next ? ` · ${next}` : ''}`];
          });
          const haveEffigy = invCount(EFFIGY) > 0;
          const got = parts.filter(([id]) => invCount(id) > 0).length;
          const lines = [
            'A <b>Cursed Effigy</b> fits the outline. Putting it in opens the <b>Secret Chains</b>: one chain per crop, '
              + `${num(FACTS['temple.chain'])} of that crop each, for a "Certificate of (crop) Giving". They can only be done once, and `
              + `finishing ${FACTS['temple.badge']} earns the Certified Farmer badge.`, // Library: Temple Secret
          ];
          if (haveEffigy) {
            lines.push(`<div class="frx-hint-need is-have"><i class="fa-solid fa-circle-check"></i> ${itemIcon(EFFIGY, 'itemimg')}<b>You have the ${esc(item(EFFIGY).name)}.</b></div>`);
          } else {
            lines.push(`The effigy is made from ${parts.length} pieces${!invState().at ? '' : ` (<b>${got} / ${parts.length}</b>)`}:`);
            for (const [id, name, how] of parts) lines.push(needLine(invCount(id), id, name, how));
            lines.push(esc(goal.finish));
            lines.push(inventoryNote());
          }
          return paras(lines);
        },
      },
      {
        option: 'pies',
        page: 'farmhouse',
        title: /Pie Induction Entropy System/i,
        show: (card) => /\bLOCKED\b/.test(card.textContent),
        html() {
          const pie = ITEM_BY_NAME['Pie Machine'];
          const quest = ARTIFACT_QUESTS[pie];
          return paras([esc(ARTIFACTS[pie] || ''), quest ? questStep(quest) : '']);
        },
      },
      {
        option: 'passwords',
        page: 'postoffice',
        title: /^\s*Secret Passwords\s*$/i,
        html(card) {
          const m = card.textContent.match(/Remaining:\s*([\d,]+)/i);
          const remaining = m ? toCount(m[1]) : null;
          const s = pwSeenRemaining(remaining);
          if (!s.at) return paras([`${gameLink('Secret Password Log', '', 'Open your Password Log')} once and the passwords you haven't entered show here.`]);
          const done = new Set(s.solved);
          const left = PASSWORDS.filter((p) => !done.has(pwKey(p)));
          const lines = left.length ? [`<b>${num(left.length)}</b> you haven't entered (from ${buddyLink('passwords/')}). Tap one to fill it in:`,
            `<div class="frx-hint-pw">${left.map((p) => pwChip(p, esc(p))).join(' ')}</div>`] : [];
          if (pwChanged({ ...s, remaining })) lines.push(`<div class="frx-sub">You've entered some since: ${gameLink('Secret Password Log', '', 'open your Password Log')} to update the list.</div>`);
          else if (remaining !== null && remaining > left.length) lines.push(`<div class="frx-sub">${buddyLink('passwords/')} doesn't list ${num(remaining - left.length)} of them yet.</div>`);
          return paras(lines);
        },
      },
    ];
    function paras(lines) {
      return lines.filter(Boolean).map((l) => (l.startsWith('<div') ? l : `<div class="frx-hint-p">${l}</div>`)).join('');
    }
    function render(page) {
      for (const h of HINTS) {
        if (page.dataset.page !== h.page) continue;
        const title = titleBlock(page, h.title);
        const card = underTitle(title, '.card'); // core
        const inner = card && card.querySelector('.card-content-inner, .card-content');
        if (!inner) continue;
        const on = opt('hints', h.option) && !(h.show && !h.show(card));
        if (on && h.inv) invForPage(page, `${h.page} opened`); // which pieces you have: read with the page (one read, shared with the Temple)
        const says = on ? h.html(card) : ''; // nothing to say (every password entered): no card
        placeHtml(inner, 'frx-hint', inner, 'append', says ? `<div class="frx-hint-head">${TAG} What this is</div>${says}` : ''); // core
      }
    }
    const renderAll = () => [...new Set(HINTS.map((h) => h.page))].forEach((name) => pages(name).forEach(render));
    feature({
      id: 'hints',
      category: 'Items and mastery', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-hint'],
      name: 'Library Hints',
      summary: 'What a hinted secret is',
      description: 'Cards that only hint at a secret (like the Temple\'s "Something Strange") also say what it is, from the game\'s Library and buddy.farm, and how far along you are.',
      options: [
        { key: 'effigy', label: 'Temple: "Something Strange" (the Cursed Effigy)' },
        { key: 'pies', label: 'Farmhouse: where the locked PIES\'s Pie Machine comes from' },
        { key: 'passwords', label: 'Post Office: the Secret Passwords you haven\'t entered (answers, from buddy.farm; read from your Password Log)' },
      ],
      css: `
        .card-content > .frx-hint { margin-top: 0; padding: 8px 15px 10px; }
        .frx-hint-pw { margin: 4px 0; overflow-wrap: anywhere; }
        .frx-hint-pw .frx-chip { max-width: 100%; margin: 2px 2px 2px 0; font-weight: bold; white-space: normal; } /* a password stays on one line where it fits */
        .frx-hint { clear: both; margin-top: 10px; padding-top: 8px; border-top: 1px solid var(--frx-border-soft);
          font-size: var(--frx-size-body); line-height: 1.45; color: var(--frx-text); }
        .frx-hint-head { margin-bottom: 4px; font-weight: bold; }
        .frx-hint-p { margin: 4px 0; }
        .frx-hint-need { margin: 4px 0; }
        .frx-hint-need img { width: 22px; height: 22px; vertical-align: middle; margin-right: 6px; }
        .frx-hint-need.is-have > i { color: var(--frx-good); }
        .frx-hint-need.is-missing > i { color: var(--frx-muted); }
      `,
      init() {
        onInventoryChange(renderAll);
        onQuestsChange(renderAll); // next steps use your open quests
        onPasswordsChange(renderAll);
      },
      scan() {
        renderAll();
      },
    });
  })();
  (() => {
    const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim();
    function enhance(page) {
      const btns = [...page.querySelectorAll('.quizanswerbtn[data-quiz][data-question][data-answer]')];
      const block = btns.length && btns[0].closest('.content-block');
      const list = block && btns[0].closest('.list-block');
      if (!list) return;
      const quiz = Number(btns[0].dataset.quiz);
      const n = Number(btns[0].dataset.question);
      const sig = `${quiz}:${n}:${opt('quiz', 'folded')}`;
      if (block.frxQuizSig === sig) return;
      block.frxQuizSig = sig;
      block.querySelectorAll('.frx-quiz').forEach((el) => el.remove());
      btns.forEach((b) => b.classList.remove('frx-quiz-right'));
      const row = (QUIZZES[quiz] || [])[n - 1];
      let body;
      if (!QUIZZES[quiz]) body = 'This quiz isn\'t in the Toolkit\'s data yet.';
      else {
        const right = row && btns.find((b) => Number(b.dataset.answer) === row[0]);
        if (!right || norm(right.textContent) !== norm(row[1])) body = 'The Toolkit\'s answer for this question doesn\'t match the buttons, so it isn\'t shown.';
        else {
          right.classList.add('frx-quiz-right');
          body = `<b>${esc(norm(right.textContent))}</b>`;
        }
      }
      list.insertAdjacentHTML('afterend', `<div class="frx-card frx-quiz" data-frx-fold-box="quiz.answer" data-frx-fold-start="${opt('quiz', 'folded') ? 'folded' : 'open'}">
        ${TAG}<b class="frx-quiz-label" data-frx-fold="quiz.answer">Answer</b>
        <div class="frx-fold-body frx-quiz-body">${body}</div></div>`);
      applyFolds(block);
    }
    feature({
      id: 'quiz',
      category: 'Town', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-quiz'],
      name: 'Quiz Answers',
      summary: 'The answer to each quiz question',
      description: 'On a Schoolhouse quiz, a card under the answer buttons has the right answer, and while it\'s open the right button is outlined. Answers are buddy.farm\'s, checked against a second source. It never answers for you.',
      options: [
        { key: 'folded', label: 'The answer starts folded on each question (tap "Answer" to see it)' },
      ],
      css: `
        .frx-quiz { margin: 10px 0; } /* inside the game's content block, which has the side margins */
        .frx-quiz-label { color: var(--frx-strong); }
        .frx-quiz-body { margin-top: 6px; }
        /* The right answer's button, while the card is open: the Toolkit's violet outline. */
        .content-block:has(> .frx-quiz:not(.is-folded)) .quizanswerbtn.frx-quiz-right { box-shadow: inset 0 0 0 2px var(--frx-tag); }
      `,
      scan() {
        pages('quiz').forEach(enhance);
      },
    });
  })();
  (() => {
    const pct = pctText; // core: "33.3%", three figures as the Library's table writes them
    function lineHtml(id) {
      const outs = WELL[id];
      if (!outs) return id ? `${TAG}buddy.farm and the Library don't list what this gives.` : '';
      const chips = outs.map(([o, p]) => itemChip(o, `${esc(itemName(o))} <b>${pct(p)}</b>`)).join(''); // core
      return `${TAG}<span class="frx-lead">${outs.length > 1 ? 'Each toss gives one of' : 'Each toss gives'}</span> ${chips}`;
    }
    function enhance(page) {
      const select = page.querySelector('select.wellloadid');
      const row = select && select.closest('.row');
      if (!row) return;
      keepScroll(() => placeHtml(row.parentElement, 'frx-well frx-sub', row, 'after', lineHtml(Number(select.value) || 0))); // core
      libraryLine(page);
    }
    function libraryLine(page) {
      const card = [...page.querySelectorAll('.card')].find((c) => /Well Tossing Caps/.test(c.textContent));
      const inner = card && card.querySelector('.card-content-inner');
      if (!inner) return;
      placeHtml(inner, 'frx-well-lib frx-sub', inner, 'append', opt('well', 'library') // core
        ? `${TAG}<span class="frx-lead">Library:</span> ${WELL_LIBRARY
          .map((n) => `<a class="frx-link" href="${esc(libraryHref(n))}" title="${esc(n)} in the Library">${esc(n)}</a>`).join(SEP)}` : '');
    }
    feature({
      id: 'well',
      category: 'Town', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-well'],
      name: 'Wishing Well',
      summary: 'What a toss can give, and the chances',
      description: 'On the Wishing Well, under "Select Item": what one toss of the item you picked can give, and the chance of each (buddy.farm, checked against the Library). Under the game\'s top text, links to every Library page about the Wishing Well (its drop tables, wants, tips and more). It never tosses anything.',
      options: [
        { key: 'library', label: 'Links to the Library\'s Wishing Well pages, under the game\'s top text' },
      ],
      css: `
        .frx-well { margin-top: 10px; line-height: 1.9; text-align: left; }
        .frx-well-lib { margin-top: 10px; }
      `,
      init() {
        onGameSelect('select.wellloadid', (select, page) => { // core
          if (page && page.dataset.page === 'well') enhance(page);
        });
      },
      scan() {
        pages('well').forEach(enhance);
      },
    });
  })();
  (() => {
    const MAX = 3; // pictures per kind, then "+N more"
    const few = (list) => list.slice(0, MAX).map((x) => x[0]).join(' ')
      + (list.length > MAX ? ` ${tipHtml(`<b>+${num(list.length - MAX)} more</b>`, tipList(list.slice(MAX).map((x) => x[1])))}` : '');
    function lineHtml(id) {
      const d = questDetailOf(id); // core
      const cap = invState().cap;
      if (!d || !invState().at) return '';
      const parts = [];
      if (opt('requests', 'needs')) {
        const short = d.want.filter(([i, n]) => invCount(i) < n);
        if (short.length) {
          parts.push(`<span class="frx-lead">Still needs:</span> ${few(short.map(([i, n]) => [
            `<span class="frx-req-item">${itemPic(i)} <b>${num(invCount(i))} / ${num(n)}</b></span>`, `${itemName(i)} ${num(invCount(i))} / ${num(n)}`]))}`);
        }
      }
      if (opt('requests', 'over') && cap) {
        const over = d.give.filter(([i, n]) => invCount(i) + n > cap);
        if (over.length) {
          parts.push(`<i class="fa-solid fa-triangle-exclamation frx-c-warn"></i> <span class="frx-lead">Rewards:</span> ${few(over.map(([i, n]) => [
            `<span class="frx-req-item">${itemPic(i)} ${countHtml(i, n)}</span>`, `${itemName(i)} +${num(n)}`]))}`);
        }
      }
      return parts.join(SEP);
    }
    function listPage(page) {
      const links = [...page.querySelectorAll('a[href*="quest.php?id="]')];
      if (!links.length) return;
      invForPage(page, 'Help Requests opened'); // core: counts are read when a page that shows them opens
      if (opt('requests', 'needs') || opt('requests', 'over')) readQuestDetails(page);
      for (const a of links) {
        const li = a.closest('li');
        if (li) rowLine(li, 'frx-req-line', lineHtml(hrefId(a))); // core
      }
    }
    function questPage(page) {
      const title = titleBlock(page, /^\s*Items Requested/i); // core
      const block = underTitle(title); // core: the game's block under it
      if (!block) return;
      for (const a of block.querySelectorAll('a[href*="item.php?id="]')) {
        const li = a.closest('li');
        if (!li) continue;
        const have = (a.textContent.match(/You have\s*([\d,]+)/i) || [])[1];
        const need = toCount((a.querySelector('.item-after') || {}).textContent);
        const short = opt('requests', 'from') && have !== undefined && toCount(have) < need;
        const el = placeHtml(li, 'frx-req-from frx-note', a, 'after', short ? elsewhereHtml(hrefId(a)) : ''); // core
        if (el) applyFolds(el);
      }
    }
    feature({
      id: 'requests',
      category: 'Townsfolk and quests', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-req'],
      name: 'Help Requests',
      summary: 'What each request still needs, on the list',
      description: 'On the Help Requests list, under each request\'s name: the items it still needs that you\'re short of ("have / need"), and which of its rewards would take you over your cap. Item pictures, three at most of each, then "+N more" (their names in the tooltip). When the list opens, the Toolkit reads the page of each request it hasn\'t read yet (once each, one at a time, a couple of seconds apart, and it stops if you leave the list), so the lines fill in over a few seconds the first time. On a request\'s own page, an item you\'re short of that only a Secret Password, a Schoolhouse quiz or a Redbrook Adventure\'s ending gives says so under it, with the way there: the password stays folded until you tap it, and a button takes you to the Post Office with it filled in (Submit Password stays yours to press); an adventure\'s link opens its page with the ending that gives the item marked. Nothing is completed for you.',
      options: [
        { key: 'needs', label: 'What a request still needs ("have / need" for the items you\'re short of)' },
        { key: 'over', label: 'Rewards that would take you over your cap' },
        { key: 'from', label: 'On a request\'s page: where an item you\'re short of comes from when only a Secret Password, a Schoolhouse quiz or a Redbrook Adventure\'s ending gives it (the password stays folded; a button fills it in at the Post Office)' },
      ],
      css: `
        .frx-req-from { margin: 0 15px 8px; }
        .frx-req-line { margin: 2px 0; } /* core's rowLine */
        .frx-req-item { white-space: nowrap; margin-right: 6px; }
      `,
      init() {
        onInventoryChange(() => this.scan());
        onQuestsChange(() => this.scan());
        onPasswordsChange(() => this.scan());
      },
      scan() {
        pages('quests').forEach(listPage);
        pages('quest').forEach(questPage);
      },
    });
  })();
  (() => {
    const layoutOf = () => countLayout('place-counts'); // core
    function enhance(page, kind) {
      const options = kind === 'explore' ? page.querySelector('#exploreoptions') : null;
      const tools = kind === 'mine' && page.querySelector('#pickaxes');
      const toolRow = tools && tools.closest('.buttons-row');
      const lists = toolRow ? [...toolRow.parentElement.children].filter((el) => el.classList.contains('list-block')) : [];
      const anchor = kind === 'fish'
        ? page.querySelector('.fishfoodarea') || page.querySelector('.biting-countdown')
          || page.querySelector('.frx-compact-feed') || page.querySelector('.fishing-action-area') // (Compact Buttons' placeholder for Feed Fish)
        : kind === 'mine' ? lists.pop() || toolRow
          : options && options.closest('.card');
      if (!anchor) return;
      const id = Number(pageQuery(page).id);
      if (!id) return;
      const items = placeDrops(kind, id);
      needPlaceDrops(kind, id); // only when there's a reason (none saved, a new game day); core decides
      invForPage(page, 'counts of what this place gives');
      const sell = kind === 'fish' && opt('place-counts', 'sellfish') ? sellPlaceFishHtml(id) : ''; // core
      placeHtml(page, 'frx-pc', anchor, 'after', items ? countsCardHtml(items, layoutOf(), undefined, sell, `${cogFor(kind)}${eventsOn('places') ? eventMark(eventNamed(placeNameOf(kind, id) || '')) : ''}`, size()) // core; the place's own last day after the gear
        : countsWaitHtml(`Reading what ${placeNameOf(kind, id) || 'this place'} gives…`));
    }
    const PAGE_KEYS = { explore: [], fish: ['fishing', 'sellfish'], mine: ['mining'], building: ['buildings'], mailbox: ['mailbox'] };
    const cogFor = (kind) => optionsCog('place-counts', [isPhone() ? 'phone' : 'wide', 'size', ...PAGE_KEYS[kind]], 'Place Counts');
    const size = () => opt('place-counts', 'size');
    const BUILDING_PAGES = [...new Set(Object.values(PRODUCED).flat().map((r) => r[1].replace(/\.php$/, '')))];
    function building(page) {
      const about = [...page.querySelectorAll('.content-block-title')].find((t) => /^\s*About\b/i.test(t.textContent));
      const anchor = underTitle(about) || page.querySelector('.page-content .card'); // core
      const made = producedOn(`${page.dataset.page}.php`).map((id) => item(id)).filter(Boolean);
      const shown = countsShownOn(page, made.map((it) => it.name)); // core
      const items = made.filter((it) => !shown.has(it.name)).map((it) => [it.id, it.name, it.img]);
      if (items.length) invForPage(page, 'counts of what this building makes');
      placeHtml(page, 'frx-pc', anchor, 'after', items.length ? countsCardHtml(items, layoutOf(), 'What it makes', '', cogFor('building'), size()) : '');
    }
    const collect = (ids, itemId) => collectMailRows(ids, itemId, () => pages('postoffice').forEach(mailbox));
    function mailbox(page) {
      const title = page.querySelector('#yourmailbox');
      const waiting = new Map();
      for (const li of page.querySelectorAll('#mailboxlist li')) {
        const name = ((li.querySelector('.item-title strong') || {}).textContent || '').trim();
        const id = name && invIdByName(name);
        const n = toCount(((li.querySelector('.item-after') || {}).textContent || '').replace(/x\s*$/i, ''));
        if (!id || !n) continue;
        const img = li.querySelector('.item-media img');
        const w = waiting.get(id) || [id, name, img ? img.getAttribute('src') : (item(id) || {}).img, 0, '', []];
        w[3] += n;
        if (li.dataset.id) w[5].push(li.dataset.id);
        waiting.set(id, w);
      }
      for (const w of waiting.values()) {
        const busy = collectingMail() === w[0]; // core
        w[4] = w[5].length ? `<a href="javascript:;" class="frx-chip frx-act frx-mb-collect${busy ? ' is-busy' : ''}" data-frx-mb="${esc(w[5].join(' '))}" data-frx-item="${w[0]}">${busy ? 'Collecting…' : `Collect ${num(w[3])}`}</a>` : '';
        w.length = 5;
      }
      if (waiting.size) invForPage(page, 'counts of your mailbox items');
      const rows = page.querySelectorAll('#mailboxlist li .item-title strong').length;
      if (waiting.size && rows) foldGameList(page.querySelector('#mailboxlist'), 'postoffice.mailbox', `${num(rows)} item${rows === 1 ? '' : 's'} in the list, counted above`, ':has(.collectallbtnnc)');
      placeHtml(page, 'frx-pc', title, 'before', waiting.size ? countsCardHtml([...waiting.values()], layoutOf(), 'In your mailbox', '', cogFor('mailbox'), size()) : '');
    }
    feature({
      id: 'place-counts',
      category: 'Explore, fish and mine', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-pc'],
      name: 'Place Counts',
      summary: 'Your counts of what a place gives, while you explore, fish or mine, at farm buildings and your mailbox',
      description: 'On an exploring place\'s screen, under the game\'s buttons, at fishing spots under "Feed Fish", and in the mines under Mining Floor Rewards and Auto-Excavation: everything that place gives (the game\'s own "Things found here" list from its info page, event items included) with your count "have / cap", red at your cap. At your farm buildings: what each makes, when the game\'s page doesn\'t already count it. At the Post Office: the items in your mailbox, red when collecting them would take you over your cap. The gear on each card has its settings right there. Counts change with every explore, catch or find in a mine (what the game says you found), with what your Craftworks makes from it worked out (open your Craftworks page once so the Toolkit knows what it makes), and are read again 10 seconds after your last one. Each item links to its page. Pick how it looks on a wide screen and on a phone.',
      options: [
        { key: 'fishing', label: 'At fishing spots too' },
        { key: 'mining', label: 'In the mines too (under Mining Floor Rewards and Auto-Excavation)' },
        { key: 'buildings', label: 'At your farm buildings: what each makes (only what the game\'s page doesn\'t count already)' },
        { key: 'mailbox', label: 'At the Post Office: your counts of the items in your mailbox (red when collecting would go over your cap)' },
        { key: 'sellfish', label: 'At fishing spots: a "Sell Unlocked Fish from (the place)" button (only unlocked fish from there; you\'re asked first)' },
        { key: 'wide', label: 'Layout on a wide screen:', choices: COUNT_CHOICES.wide, default: 'B' },
        { key: 'size', label: 'Card size:', choices: COUNT_SIZES, default: 's' }, // core
        { key: 'phone', label: 'Layout on a phone:', choices: COUNT_CHOICES.phone, default: 'E' },
        { key: 'tight', label: 'An exploring place: a little less space between the game\'s parts, so more of the card shows (wider than a phone; on a phone the rows keep their size)' },
      ],
      init() {
        onTapped('.frx-mb-collect', (b) => collect(b.dataset.frxMb.split(' ').filter(Boolean), b.dataset.frxItem)); // core
        onInventoryChange(() => this.scan());
        onPlaceDrops(() => this.scan());
        onWindowChange(() => this.scan()); // core
      },
      scan() {
        tightPage('area', opt('place-counts', 'tight')); // core
        pages('area').forEach((p) => enhance(p, 'explore'));
        if (opt('place-counts', 'fishing')) pages('fishing').forEach((p) => enhance(p, 'fish'));
        if (opt('place-counts', 'mining')) pages('mining').forEach((p) => enhance(p, 'mine'));
        BUILDING_PAGES.forEach((n) => pages(n).forEach((p) => (opt('place-counts', 'buildings') ? building(p) : p.querySelector('.frx-pc')?.remove())));
        pages('postoffice').forEach((p) => (opt('place-counts', 'mailbox') ? mailbox(p) : p.querySelector('.frx-pc')?.remove()));
      },
    });
  })();
  (() => {
    const PLACE_ROWS = { explore: 'a[href^="area.php?id="]', fish: 'a[href^="fishing.php?id="]', mine: 'a[href^="mining.php?id="]' };
    const nameOf = (title) => ((title && title.firstChild && title.firstChild.textContent) || '').trim(); // the title's first text, as core's readers
    function rows(page, sel, find, on) {
      if (sameAsLast(page, 'events', `${on}:${datesAt}`)) return; // core: nothing new on this page
      for (const a of page.querySelectorAll(sel)) {
        const title = a.querySelector('.item-title');
        const name = nameOf(title);
        if (name) titleMark(title, on ? eventMark(find(name, a.getAttribute('href'))) : ''); // core
      }
    }
    let datesAt = 0; // counts each time new dates came in, so the rows are looked at again
    function itemPage(page) {
      const li = eventItemRow(page); // core
      if (!li) return;
      const ev = opt('events', 'items') ? eventItem(Number(page.dataset.itemId) || Number(pageQuery(page).id)) : null;
      rowLine(li, 'frx-event-line', ev && eventWords(ev) ? eventMark(ev) : ''); // core
    }
    function cookbook(page) {
      for (const li of page.querySelectorAll('li[data-id]')) {
        titleMark(li.querySelector('.item-title'), opt('events', 'kitchen') ? eventMark(eventItem(li.dataset.id)) : '');
      }
    }
    function shop(page) {
      const ev = opt('events', 'town') ? eventPage('Event Shop', 'eventshop.php') : null;
      noteAt(page, 'frx-event-shop', page.querySelector('.content-block-title'), 'before', ev ? `Open ${eventMark(ev)}` : ''); // core
    }
    feature({
      id: 'events',
      category: 'Explore, fish and mine', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-event'],
      name: 'Event Marks',
      summary: 'What\'s only here for an event, and when it goes',
      description: 'Puts the game\'s event leaf on anything that\'s only here for a while, with when it goes: places (Santa\'s Workshop "until Jan 3"), Home\'s and Town\'s event rows, meals, crops\' event drops, and items on the count cards. The dates are the game\'s own, from its update posts, read once when there\'s a new post (or when you open that page). When a post gives something no day of its own, it says when the event ends; an item no post dates shows the Library\'s months.',
      options: [
        { key: 'places', label: 'On Explore, Go Fishing and the Mines: places that go' },
        { key: 'town', label: 'On Home and in Town: event pages, and in the Event Shop when it closes' },
        { key: 'kitchen', label: 'In My Kitchen\'s meal list and My Cookbook: meals you can only cook for a while' },
        { key: 'farm', label: 'On the farm: the event items the seed you pick can drop' },
        { key: 'counts', label: 'On the count cards while you explore, fish and mine (Place Counts): event items', needs: 'place-counts' },
        { key: 'items', label: 'On an event item\'s page: when it goes' },
      ],
      css: `
        .frx-event-shop { margin: 10px 15px 0; }
      `,
      init() { onEventDates(() => { datesAt += 1; this.scan(); }); }, // core
      scan() {
        for (const [name, sel] of Object.entries(PLACE_ROWS)) pages(name).forEach((p) => rows(p, sel, eventNamed, opt('events', 'places')));
        const list = [...pages('town'), ...document.querySelectorAll('.view-main .page[data-page^="index-"]')];
        list.forEach((p) => rows(p, 'li a[href*=".php"]', eventPage, opt('events', 'town')));
        pages('item').forEach(itemPage);
        pages('cookbook').forEach(cookbook);
        pages('eventshop').forEach(shop);
      },
    });
  })();
  (() => {
    const H = 48; // button height, px (the game's: 60 and more)
    feature({
      id: 'compact',
      category: 'The Toolkit', // its place on the settings page (core: SETTINGS_CATS)
      name: 'Compact Buttons',
      summary: 'Shorter game buttons on a wide screen',
      description: `On a screen wider than a phone, the game's big buttons are shorter (${H}px instead of 60 and more), so more of the page fits. Every button stays and does the same thing. On a phone the buttons keep the game's sizes. During Frozen Fishing, the thermometer and what you caught stay in one place instead of sliding with every catch (on a phone too).`,
      options: [
        { key: 'fishing', label: 'Fishing: Sell Unlocked Fish, Large Net, LN x10 and Feed Fish in one row' },
      ],
      css: `
        /* Frozen Fishing's thermometer (Dec 20 on) sits beside the result text (#consoletxt) in one centred flex row, so
           both slid sideways with every result's width, and the thermometer jumped to the middle while the result
           faded out (Brad, 2026-12-20: "things shift around a lot on screen"). Fixed columns instead: nothing moves,
           even while the result is hidden. Wide enough for a net's rows of pictures; on a wider screen an empty third
           column keeps the result in the middle of the page, as without the thermometer. The game's box was a plain div
           with an inline flex style at first and has its own class since about Dec 21: both are matched. */
        body.frx-compact-fishing .page[data-page="fishing"] :is(.frozen-fishing-header, div[style*="flex"]):has(> * + #consoletxt) {
          display: grid !important; grid-template-columns: 40px minmax(0, 250px); } /* clear of the game's arrows on a phone */
        .frx-compact-feed { display: none; } /* a phone keeps the game's layout */
        @media (min-width: ${PHONE_W + 1}px) {
          body.frx-compact-fishing .page[data-page="fishing"] :is(.frozen-fishing-header, div[style*="flex"]):has(> * + #consoletxt) {
            grid-template-columns: 40px minmax(0, 340px) 40px; }
        }
        @media (min-width: ${PHONE_W + 1}px) {
          /* (only while Feed Fish, or the Toolkit's placeholder for it, is there; else the three fill the row) */
          body.frx-compact-fishing .page[data-page="fishing"]:has(.fishfoodarea, .frx-compact-feed) .fishing-action-area { padding-right: 25%; }
          /* The placeholder for Feed Fish when you have no Fish Flakes: the fourth place in the row, dashed, so it
             doesn't read as a button to use. It sits right after the row and is drawn beside it, like Feed Fish. */
          body.frx-compact-fishing .page[data-page="fishing"] .frx-compact-feed { display: block; margin-top: -${H}px; padding-left: 75%; }
          body.frx-compact-fishing .page[data-page="fishing"]:has(.fishing-action-area[style*="none"]) .frx-compact-feed { display: none; }
          .frx-compact-feed a { display: block; height: ${H}px; box-sizing: border-box; padding: ${(H - 30) / 2 - 1}px 2px 0; line-height: 15px;
            text-align: center; font-size: var(--frx-size-note); overflow: hidden; text-decoration: none;
            color: var(--frx-text); border: 1px dashed var(--frx-border); }
          .frx-compact-feed a span { color: var(--frx-link); text-decoration: underline; }
          body.frx-compact-fishing .page[data-page="fishing"] .fishing-action-area .button {
            min-height: ${H}px !important; height: ${H}px !important; padding: ${(H - 30) / 2}px 2px 0 !important; line-height: 15px !important;
            box-sizing: border-box; overflow: hidden; }
          /* The picture sits on the title's line, so two lines fit. */
          body.frx-compact-fishing .page[data-page="fishing"] .fishing-action-area .button > img + br { display: none; }
          /* --frx-fish-between: the height of what the game puts between the row and Feed Fish (its "BITING ends in"
             countdown), measured in scan: Feed Fish is lifted past it, and what follows keeps clear of it. */
          body.frx-compact-fishing .page[data-page="fishing"] .fishfoodarea {
            margin-top: calc(-${H}px - var(--frx-fish-between, 0px)); margin-bottom: var(--frx-fish-between, 0px); padding-left: 75%; }
          body.frx-compact-fishing .page[data-page="fishing"] .fishfoodarea .buttons-row { display: block; max-width: none !important; margin: 0 !important; }
          body.frx-compact-fishing .page[data-page="fishing"] .fishfoodbtn {
            width: 100% !important; margin: 0 !important; min-height: ${H}px !important; height: ${H}px !important;
            padding: ${(H - 30) / 2}px 2px 0 !important; line-height: 15px !important; box-sizing: border-box; overflow: hidden; }
          /* Feeding fish: the game hides the other three, so Feed Fish (Stop) takes its own line again. */
          body.frx-compact-fishing .page[data-page="fishing"]:has(.fishing-action-area[style*="none"]) .fishfoodarea { margin-top: 0; margin-bottom: 0; padding-left: 0; }
        }
      `,
      init() {
        onInventoryChange(() => this.scan()); // the placeholder for Feed Fish follows your Fish Flakes
        debugInfo(172, 'Compact Buttons', () => `${[...document.body.classList].filter((c) => c.startsWith('frx-compact-')).join(', ') || 'no page on'}; `
          + `${isPhone() ? 'phone width: the game\'s sizes' : 'wider than a phone: compact'}`); // core
      },
      scan() {
        document.body.classList.toggle('frx-compact-fishing', opt('compact', 'fishing'));
        for (const page of pages('fishing')) {
          const row = page.querySelector('.fishing-action-area');
          const feed = page.querySelector('.fishfoodarea');
          const flakes = invIdByName('Fish Flakes'); // core
          const out = opt('compact', 'fishing') && row && !feed && flakes && invCount(flakes) === 0;
          placeHtml(page, 'frx-compact-feed', row, 'after', out // core
            ? `<a href="item.php?id=${flakes}" title="FarmRPG Toolkit: you have no Fish Flakes, which Feed Fish uses. Opens the Fish Flakes page."><b>Feed Fish · 0 Left</b><br><span>Where to get Fish Flakes</span></a>` : '');
          let between = 0;
          for (let el = row && feed && row.nextElementSibling; el && el !== feed; el = el.nextElementSibling) {
            const cs = getComputedStyle(el);
            if (cs.display !== 'none' && !el.classList.contains('frx-pc')) between += el.offsetHeight + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom);
          }
          const px = `${between}px`;
          if (page.style.getPropertyValue('--frx-fish-between') !== px) page.style.setProperty('--frx-fish-between', px);
        }
      },
    });
  })();
  (() => {
    function thingOf(page) {
      const q = pageQuery(page);
      switch (page.dataset.page) {
        case 'quest': {
          const open = (questsState().open || []).find((x) => x.id === Number(q.id));
          const t = page.querySelector('.page-content .item-title');
          return ['quest', open ? open.title : (t ? t.textContent.trim() : '')];
        }
        case 'location': {
          const kind = PLACE_TYPES[q.type]; // core: location.php?type= -> kind
          return kind ? [kind, placeNameOf(kind, q.id)] : null; // core
        }
        case 'pet': {
          const t = titleBlock(page, /^\s*About the /i);
          return t ? ['pet', t.textContent.trim().replace(/^About the /i, '')] : null;
        }
        case 'mailbox': {
          const npc = mailboxNpc(page); // core
          return npc ? ['townsfolk', npc.name] : null;
        }
        default: return null;
      }
    }
    feature({
      id: 'buddy',
      category: 'Items and mastery', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-bf', 'frx-more'],
      name: 'buddy.farm Links',
      summary: 'buddy.farm for every place, quest, pet and townsfolk',
      description: 'A small violet button with an arrow after each place, Help Request, pet and townsfolk the Toolkit names opens its buddy.farm page in a new tab (the name itself still opens the game\'s page). At the bottom of a Help Request, a place\'s info page, a pet\'s page and a townsfolk\'s mailbox: "More: Library · buddy.farm" (the Library when it has a page for it). Items already have this on their own page (Item Uses).',
      options: [
        { key: 'arrows', label: 'A small buddy.farm button after each place, Help Request, pet and townsfolk the Toolkit names' },
        { key: 'more', label: '"More: Library · buddy.farm" at the bottom of their own pages' },
      ],
      scan() {
        for (const name of ['quest', 'location', 'pet', 'mailbox']) {
          pages(name).forEach((page) => {
            const t = opt('buddy', 'more') ? thingOf(page) : null;
            if (t && t[1]) buddyMore(page, t[0], t[1]);
            else page.querySelectorAll('.frx-more').forEach((el) => el.remove());
          });
        }
      },
    });
  })();
  (() => {
    const CANCEL = /^\s*(cancel|no)\s*$/i;
    const POPUP = '.modal.modal-in, .actions-modal.modal-in';
    const openPopup = () => [...document.querySelectorAll(POPUP)].pop() || null;
    function yesButton(popup) {
      if (popup.querySelector('input, textarea, select')) return null;
      const buttons = [...popup.querySelectorAll('.modal-button, .actions-modal-button')];
      if (buttons.length === 1) return buttons[0];
      if (buttons.length !== 2) return null;
      const yes = buttons.filter((b) => !CANCEL.test(b.textContent));
      return yes.length === 1 && buttons.some((b) => CANCEL.test(b.textContent)) ? yes[0] : null;
    }
    feature({
      id: 'enter-yes',
      category: 'The Toolkit', // its place on the settings page (core: SETTINGS_CATS)
      name: 'Enter for Yes',
      summary: 'Enter presses Yes in the game\'s Yes / Cancel popups, and OK',
      description: 'With a keyboard: in the game\'s own Yes / Cancel popups, the centred ones and the ones that slide up from the bottom ("Really cheer Buddy on?"), Enter presses Yes, exactly like tapping it. In a popup with one button ("Success!" with OK), Enter presses that button. While any popup is open, Enter never presses the button behind it (which opened another popup). Holding Enter down never answers a second popup, and a box to type in keeps its own Enter.',
      init() {
        document.addEventListener('keydown', (e) => {
          if (e.key !== 'Enter' || e.isComposing || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
          if (!featureOn(this)) return;
          const popup = openPopup();
          if (!popup) return;
          if (popup.contains(document.activeElement) && document.activeElement.matches('input, textarea, select')) return;
          e.preventDefault();
          e.stopPropagation();
          if (document.activeElement && !popup.contains(document.activeElement)) document.activeElement.blur();
          const yes = !e.repeat && yesButton(popup);
          if (yes) yes.click();
        }, true);
      },
    });
  })();
  (() => {
    feature({
      id: 'hold-count',
      category: 'The Toolkit', // its place on the settings page (core: SETTINGS_CATS)
      name: 'Hold to Count',
      summary: 'Hold the game\'s + or − to keep counting',
      description: 'Beside the game\'s amount boxes (the Workshop, the Locksmith, shops, mailboxes): press and hold + or − and the amount keeps going, faster the longer you hold, up to the most you can make, open or buy. A tap still changes it by one. Only the number in the box changes; you still press the game\'s own button.',
      css: `
        button.pqty, button.mqty { touch-action: manipulation; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
      `,
      init() { holdToCountWhen(() => true); }, // core
    });
  })();
  (() => {
    const MENU_PLACES = [ // the menu's rows (not core's PLACES, the game's exploring, fishing and mining places)
      { key: 'mastery', section: 'shortcuts', icon: 'fa-trophy', label: 'Mastery', href: 'mastery.php', default: false },
      { key: 'quests', section: 'shortcuts', icon: 'fa-clipboard-list', label: 'Help Requests', href: 'quests.php' },
      { key: 'npclevels', section: 'shortcuts', icon: 'fa-heart', label: 'Friendship Levels', href: 'npclevels.php', default: false },
      { key: 'temple', section: 'shortcuts', icon: 'fa-place-of-worship', label: 'Temple of Reward', href: 'temple.php', default: false },
      { key: 'locksmith', section: 'shortcuts', icon: 'fa-key', label: 'Locksmith', href: 'locksmith.php', default: false },
      { key: 'flea', section: 'shortcuts', icon: 'fa-tags', label: 'Flea Market', href: 'flea.php', default: false },
      { key: 'tent', section: 'shortcuts', icon: 'fa-campground', label: 'Borgen\'s Camp', href: 'tent.php', default: false },
      { key: 'bmerc', section: 'shortcuts', icon: 'fa-store', label: 'Borgen Mercantile', href: 'bmerc.php', default: false },
      {
        key: 'settings', section: 'toolkit', icon: 'fa-sliders', label: 'Settings',
        open: () => openToolkit(), // the FarmRPG Toolkit page
      },
      {
        key: 'chat', section: 'toolkit', icon: 'fa-comments', label: 'Hide or show chat', wide: true,
        note: 'on a wide screen, a chat icon beside Home and Meals in the game\'s bottom bar (and a row in this menu) hides the chat, so the page takes the whole width (remembered; tap again to bring it back)',
        menuLabel: () => (chatHidden() ? 'Show chat' : 'Hide chat'),
        open: () => toggleChat(),
      },
      {
        key: 'debug', section: 'toolkit', icon: 'fa-bug', label: 'Debug',
        note: 'a report on the Toolkit and the page you\'re on, to copy and send when something looks wrong',
        open: () => openDebug(),
      },
    ];
    const shown = (section) => MENU_PLACES.filter((p) => p.section === section && opt('menu', `place.${p.key}`)
      && !(p.wide && !chatBeside())); // core: only while the game's chat is beside the page
    const chatHidden = () => !!store.get('menu.chatHidden', false);
    const closed = (p) => !!(p.href && shopSells(p.href) && shopSells(p.href).closed);
    const row = (p) => `<li class="${closed(p) ? 'frx-menu-closed' : ''}">
        <a href="${p.href ? esc(p.href) : 'javascript:;'}" ${p.href ? 'data-view=".view-main"' : ''}
          class="item-link ${p.href ? 'close-panel' : ''}" data-frx-place="${esc(p.key)}"
          ${closed(p) ? 'title="Not in Town the last time you opened it"' : ''}>
          <div class="item-content"><div class="item-inner">
            <div class="item-title"><i class="fa-solid fa-fw ${esc(p.icon)}"></i>&nbsp; ${esc(p.menuLabel ? p.menuLabel() : p.label)}</div>
            ${closed(p) ? '<div class="item-after frx-menu-check-state">Closed</div>' : ''}
          </div></div>
        </a></li>`;
    const ROWS = [['44', '44px (the game\'s size)'], ['40', '40px'], ['36', '36px'], ['32', '32px, smaller text']];
    function rowSize(ft) {
      const h = opt('menu', isPhone() ? 'rows.phone' : 'rows.wide');
      if (ft.dataset.row === h) return;
      ft.dataset.row = h;
      ft.style.setProperty('--frx-menu-row', `${h}px`);
      ft.style.setProperty('--frx-menu-pad', `${Math.max(2, (Number(h) - 24) / 2)}px`);
    }
    function checkHtml() {
      if (!opt('menu', 'check')) return '';
      const all = dataStatus();
      if (!all.length) return '';
      const todo = all.filter((d) => d.state !== 'ok');
      if (!todo.length) {
        return '<div class="frx-menu-head">Data check</div>'
          + '<div class="frx-menu-check is-ok"><i class="fa-solid fa-circle-check"></i> All seen</div>';
      }
      return `<div class="frx-menu-head">Data check · <span class="frx-menu-check-n">${todo.length} to open</span></div>
        <ul class="frx-menu-check-list">${todo.map((d) => `<li>
          <a href="${esc(d.page)}" data-view=".view-main" class="item-link close-panel" title="Used for ${esc(d.why)}">
            <div class="item-content"><div class="item-inner">
              <div class="item-title"><i class="fa-solid fa-fw fa-triangle-exclamation"></i>&nbsp; ${esc(d.label)}</div>
              <div class="item-after frx-menu-check-state">${esc(d.note || '')}</div>
            </div></div>
          </a></li>`).join('')}</ul>`;
    }
    function updateBar(ft) {
      const boxes = document.querySelectorAll('.frx-menu-state');
      const all = opt('menu', 'check') ? dataStatus() : []; // asked once: it looks at every kind of saved data
      if (!all.length) { boxes.forEach((box) => setHtml(box, '')); return; }
      const n = all.filter((d) => d.state !== 'ok').length;
      const html = n
        ? `<span class="frx-menu-badge is-warn" title="Data check: ${countText(n, 'page')} to open">${n}</span>`
        : '<span class="frx-menu-badge is-ok" title="All clear"><i class="fa-solid fa-check"></i></span>';
      boxes.forEach((box) => setHtml(box, html));
      if (ft.classList.contains('is-open')) setHtml(ft.querySelector('.frx-menu-checks'), checkHtml());
    }
    function fillMenu(ft) {
      setHtml(ft.querySelector('.frx-menu-checks'), checkHtml());
      const short = shown('shortcuts');
      setHtml(ft.querySelector('.frx-menu-short'), short.length
        ? `<div class="frx-menu-head">Shortcuts</div><ul>${short.map(row).join('')}</ul>` : '');
      setHtml(ft.querySelector('.frx-menu-places'), shown('toolkit').map(row).join(''));
    }
    function addBar() {
      const panel = document.querySelector('.panel-left');
      if (!panel || panel.querySelector('.frx-menu')) return;
      const ft = document.createElement('div');
      ft.className = 'frx-menu';
      ft.innerHTML = `
        <div class="frx-menu-menu list-block">
          <div class="frx-menu-checks"></div>
          <div class="frx-menu-short"></div>
          <ul class="frx-menu-places"></ul>
        </div>
        <a href="javascript:;" class="frx-menu-bar">
          <span class="frx-menu-ico"><i class="fa-solid fa-fw fa-compass"></i><span class="frx-menu-state"></span></span>&nbsp; Toolkit
          <i class="fa-solid fa-chevron-up frx-menu-chev"></i>
        </a>`;
      panel.appendChild(ft);
      panel.classList.add('frx-has-ft');
    }
    function addButton() {
      const btns = document.querySelector('#bottom .footer-btn-row');
      const had = btns && btns.querySelector('.frx-menu-btn');
      if (!btns || !opt('menu', 'button')) { if (had) had.remove(); return; }
      if (had) return;
      btns.insertAdjacentHTML('afterbegin', '<a href="javascript:;" class="button footer-btn frx-menu-btn" title="Toolkit">'
        + '<span class="frx-menu-ico"><i class="fa-solid fa-fw fa-compass"></i><span class="frx-menu-state"></span></span></a>');
    }
    function addChatButton() {
      const btns = document.querySelector('#bottom .footer-btn-row');
      let btn = btns && btns.querySelector('.frx-chat-btn');
      if (!btns || !opt('menu', 'place.chat')) { if (btn) btn.remove(); return; }
      if (!btn) {
        btns.insertAdjacentHTML('beforeend', '<a href="javascript:;" class="button footer-btn frx-chat-btn"><i class="fa-solid fa-fw fa-comments"></i></a>');
        btn = btns.lastElementChild;
        const icon = document.querySelector('#openchatbtn i');
        if (icon) { btn.firstChild.className = icon.className; btn.firstChild.style.color = getComputedStyle(icon).color; }
      }
      const title = chatHidden() ? 'Show chat' : 'Hide chat';
      if (btn.title === title) return;
      btn.title = title;
      btn.classList.toggle('is-off', chatHidden());
    }
    function toggleChat() {
      store.set('menu.chatHidden', !chatHidden());
      watchChat(); // core
      addChatButton();
    }
    function currentPage() {
      return screenPage(); // core
    }
    function report() {
      const lines = [];
      const add = (k, v) => lines.push(`${k} = ${v}`);
      const stamp = stampText; // core
      const gm = typeof GM_info !== 'undefined' ? GM_info : null; // the script manager's info, when it gives it
      lines.push(`[${TOOLKIT}]`);
      add('Version', VERSION);
      add('Script manager', gm ? `${gm.scriptHandler || '?'} ${gm.version || ''}`.trim() : 'unknown');
      add('Time', new Date().toString());
      add('Browser', navigator.userAgent);
      add('FRPG HUD', hudPresent() ? 'running' : 'not seen');
      add('Window', `${innerWidth} x ${innerHeight}, pixel ratio ${devicePixelRatio}`);
      add('Dark mode', document.body.classList.contains('layout-dark') ? 'on' : 'off');
      add('Body classes', document.body.className || '(none)');
      const mq = (q) => matchMedia(q).matches;
      add('Display mode', ['standalone', 'minimal-ui', 'fullscreen', 'browser'].find((m) => mq(`(display-mode: ${m})`)) || 'unknown');
      add('App window (core isAppWindow)', isAppWindow() ? 'yes' : 'no');
      add('Reduced motion', mq('(prefers-reduced-motion: reduce)') ? 'yes (the game stops animating the farm\'s grow bars)' : 'no');
      add('Touch screen / mouse', `${mq('(pointer: coarse)') ? 'touch' : 'mouse'}, hover ${mq('(hover: hover)') ? 'yes' : 'no'}`);
      lines.push('', '[Game]');
      const appScript = [...document.scripts].map((s) => s.src).find((s) => /index-app\.php/.test(s)) || '';
      add('Game script version', (appScript.match(/\?(\d+)/) || [])[1] || 'unknown');
      add('jQuery', window.jQuery ? window.jQuery.fn.jquery : 'missing');
      add('Framework7 view', window.mainView ? `ok, active page ${(window.mainView.activePage || {}).name || '?'}` : 'missing');
      add('Game scroll to restore', String(window.currentScroll ?? 'n/a'));
      const page = currentPage();
      lines.push('', '[Page]');
      add('Page', page ? page.dataset.page : 'unknown');
      add('Title', page ? pageTitle(page) || '(none)' : '');
      add('Address', location.pathname + location.hash);
      add('Pages kept by the game', [...document.querySelectorAll('.view-main .page')].map((p) => p.dataset.page).join(', '));
      const pc = page && page.querySelector('.page-content');
      add('Scroll', pc ? `${Math.round(pc.scrollTop)} of ${pc.scrollHeight} (screen ${pc.clientHeight})` : 'n/a');
      const pieces = !page ? [] : FEATURES.map((f) => [f.name, (f.pieces || [])
        .reduce((n, pre) => n + page.querySelectorAll(`[class^="${pre}"], [class*=" ${pre}"]`).length, 0)]).filter(([, n]) => n);
      add('Toolkit pieces on this page', pieces.length ? pieces.map(([n, c]) => `${n} ${c}`).join(', ') : 'none');
      lines.push('', '[Syntax]');
      add('This build', BUILD_CHECK);
      lines.push('', '[Game hooks]');
      for (const [label, state, note] of gameHooks()) add(label, `${state}${note ? ` (${note})` : ''}`);
      lines.push('', '[Features]');
      for (const f of FEATURES) {
        const off = (f.options || []).filter((o) => !o.choices && !o.time && !opt(f.id, o.key)).map((o) => o.key);
        const picked = (f.options || []).filter((o) => o.choices || o.time).map((o) => `${o.key}: ${opt(f.id, o.key) || 'no time set'}`);
        const state = broken.has(f.id) ? 'STOPPED after an error' : featureOn(f) ? 'on' : 'off';
        add(f.name, `${state}${off.length ? ` (parts off: ${off.join(', ')})` : ''}${picked.length ? ` (${picked.join(', ')})` : ''}`);
      }
      lines.push('', '[Feature data]');
      for (const [label, text] of debugLines()) add(label, text); // core: each part gives its own line (audit E1)
      for (const d of dataStatus()) add(`Data check: ${d.label}`, `${d.state} (${d.note || ''})`);
      lines.push('', '[Activity since this page load]');
      add('Started', ago(ACTIVITY.since));
      add('Page checks', ACTIVITY.scans ? `${ACTIVITY.scans}, ${(ACTIVITY.scanMs / ACTIVITY.scans).toFixed(1)} ms each on average, slowest ${ACTIVITY.slowest.toFixed(0)} ms (${ACTIVITY.slowestPage || '?'})` : 'none');
      add('Slowest parts of a page check', Object.entries(PART_MS).sort((a, b) => b[1].total - a[1].total).slice(0, 8)
        .map(([n, p]) => `${n} ${p.total.toFixed(0)} ms in all, longest ${p.max.toFixed(0)} ms (${p.page || '?'})`).join('; ') || 'none yet');
      add('Redrawn pages settled', ACTIVITY.settled);
      const held = store.get('debug.scroll', []);
      lines.push('', '[Page held still or settled (newest last)]');
      if (!held.length) lines.push('none');
      for (const h of held) lines.push(`${stamp(h.at)}  ${h.page}  ${h.moved > 0 ? '+' : ''}${h.moved}px  ${h.settle ? h.anchor : `held at "${h.anchor}"`}`);
      lines.push('', '[Saved data]');
      const sizes = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k.startsWith('frx.')) sizes.push([k.slice(4), (localStorage.getItem(k) || '').length]);
      }
      sizes.sort((a, c) => c[1] - a[1]);
      add('Total', `${sizes.length} keys, ${Math.round(sizes.reduce((s, [, n]) => s + n, 0) / 1024)} KB`);
      add('Largest', sizes.slice(0, 5).map(([k, n]) => `${k} ${(n / 1024).toFixed(1)} KB`).join(', '));
      add('All keys', sizes.map(([k]) => k).sort().join(', '));
      const reqs = store.get('debug.requests', []);
      const hour = reqs.filter((r) => Date.now() - r.at < 60 * 60 * 1000).length;
      lines.push('', `[Requests to the server: ${hour} in the last hour, newest last]`);
      if (!reqs.length) lines.push('none');
      for (const r of reqs) { // every one kept (complete, Brad 2026-11-27)
        lines.push(`${stamp(r.at)}  ${r.page}  ${r.why || ''}  ${r.ok ? `${r.ms} ms` : 'FAILED'}`);
      }
      const replies = store.get('debug.replies', []);
      lines.push('', '[Game replies used, no request (newest last)]');
      if (!replies.length) lines.push('none');
      for (const r of replies) {
        lines.push(`${stamp(r.at)}  ${r.page}  ${r.note || ''}`);
      }
      const fixes = store.get('debug.counts', []);
      lines.push('', '[Counts a read corrected: item, kept from the reply, the game\'s count, the reply (newest last)]');
      if (!fixes.length) lines.push('none');
      for (const f of fixes) lines.push(`${stamp(f.at)}  ${f.item}  ${f.had} -> ${f.game} (${f.game - f.had > 0 ? '+' : ''}${f.game - f.had})  ${f.why}`);
      const acts = store.get('debug.actions', []);
      lines.push('', '[Toolkit actions you asked for, step by step (newest last)]');
      if (!acts.length) lines.push('none');
      for (const a of acts) lines.push(`${stamp(a.at)}  ${a.note}`);
      const probs = PROBLEMS.list();
      lines.push('', '[Problems, newest last]');
      if (!probs.length) lines.push('none');
      for (const p of probs) lines.push(`${stamp(p.at)}  ${p.note}`.trim(), `  ${String(p.error).replace(/\n/g, '\n  ')}`);
      return lines.join('\n');
    }
    let sheet = null;
    function closeDebug() { if (sheet) { sheet.remove(); sheet = null; } }
    function openDebug() {
      closeDebug();
      sheet = document.createElement('div');
      sheet.className = 'frx-dbg';
      sheet.innerHTML = `<div class="frx-dbg-box">
        <div class="frx-dbg-head"><i class="fa-solid fa-bug"></i>&nbsp; Toolkit debug
          <a href="javascript:;" class="frx-dbg-x" title="Close"><i class="fa-solid fa-xmark"></i></a></div>
        <div class="frx-dbg-note">About the Toolkit and the page you're on. Includes your farm's id and page names; no cookies or passwords. Copy it and send it along.</div>
        <textarea class="frx-dbg-text" readonly spellcheck="false"></textarea>
        <div class="frx-dbg-btns">
          <a href="javascript:;" class="button btngreen frx-dbg-copy">Copy</a>
          <a href="javascript:;" class="button btngray frx-dbg-refresh">Refresh</a>
          <a href="javascript:;" class="button btngray frx-dbg-close">Close</a>
        </div></div>`;
      document.body.appendChild(sheet);
      const text = sheet.querySelector('.frx-dbg-text');
      text.value = report();
      sheet.addEventListener('click', async (e) => {
        if (e.target === sheet || e.target.closest('.frx-dbg-x, .frx-dbg-close')) { closeDebug(); return; }
        if (e.target.closest('.frx-dbg-refresh')) { text.value = report(); return; }
        const copy = e.target.closest('.frx-dbg-copy');
        if (!copy) return;
        try { await navigator.clipboard.writeText(text.value); } catch { text.select(); document.execCommand('copy'); }
        copy.textContent = 'Copied';
        setTimeout(() => { copy.textContent = 'Copy'; }, 1500);
      });
    }
    feature({
      id: 'menu',
      category: 'The Toolkit', // its place on the settings page (core: SETTINGS_CATS)
      pieces: ['frx-menu'],
      name: 'Toolkit Menu',
      summary: 'Data check, shortcuts, Hide chat, Settings, Debug',
      description: 'The Toolkit bar at the bottom of the game\'s left menu (the compass): the Data check, shortcuts to game pages you pick (a shop that\'s closed right now is greyed), Hide chat (on a wide screen, also a chat icon in the game\'s bottom bar), Settings and Debug, with the row height you pick. On a phone, a Toolkit button in the game\'s bottom bar opens it (or open the left menu). Reminders for the daily reset and for Borgen\'s Camp opening, if you choose them: the reset\'s comes 15 minutes before it and the camp\'s when it opens, or each at a time you set; they go by the clock and make no requests to the game.',
      options: [
        { key: 'check', label: 'Data check: lists pages the Toolkit hasn\'t seen yet or that are out of date (your perks, Mastery, Help Requests, Townsfolk of the Day...), with links' },
        { key: 'button', label: 'On a phone: a Toolkit button in the game\'s bottom bar, beside Home and Meals (opens this menu)' },
        { key: 'poll', label: 'Home: the game\'s "NEW POLL" names the poll (or how many) and goes straight to it' },
        { key: 'rows.wide', label: 'Row height in the menu, on a wide screen:', choices: ROWS, default: '40' },
        { key: 'rows.phone', label: 'Row height in the menu, on a phone:', choices: ROWS, default: '44' },
        { key: 'remind.reset', label: 'Reminder: the daily reset', remind: 'The daily reset', at: 'remind.reset.at', choices: REMIND_HOW, default: 'off' },
        { key: 'remind.reset.at', label: 'at a time on your own clock, or left empty, 15 minutes before the reset (midnight game time; the game is then down for 10 minutes)', time: true },
        { key: 'remind.camp', label: 'Reminder: Borgen\'s Camp is open (Wednesdays)', remind: 'Borgen\'s Camp is open (Wednesdays)', at: 'remind.camp.at', choices: REMIND_HOW, default: 'off' },
        { key: 'remind.camp.at', label: 'at a time on your own clock, or left empty, when it opens (Wednesday\'s reset)', time: true },
        ...MENU_PLACES.filter((p) => p.section === 'shortcuts').map((p) => ({ key: `place.${p.key}`, label: p.label, group: 'Shortcuts', default: p.default })),
        ...MENU_PLACES.filter((p) => p.section === 'toolkit').map((p) => ({ key: `place.${p.key}`, label: p.note ? `${p.label}: ${p.note}` : p.label, group: 'Toolkit', default: p.default })),
      ],
      css: `
        .frx-menu { position: absolute; left: 0; right: 0; bottom: 0; z-index: 5001; } /* the menu's own view sits at 5000 */
        .panel-left.frx-has-ft .page-content { padding-bottom: 56px; } /* nothing in the menu hides behind the bar */
        /* The Toolkit's own: its violet (style guide); green and orange only where they mean good or needs attention. */
        .frx-menu-bar { display: flex; align-items: center; height: 55px; padding: 0 15px; box-sizing: border-box;
          font-size: var(--frx-size-name); color: inherit; border-top: 2px solid var(--frx-tag);
          background: color-mix(in srgb, var(--frx-surface) 88%, transparent); }
        .frx-menu-chev { margin-left: auto; font-size: var(--frx-size-note); opacity: .7; transition: transform .2s; }
        .frx-menu.is-open .frx-menu-chev { transform: rotate(180deg); }
        .frx-menu-menu.list-block { display: none; margin: 0; border-top: 2px solid var(--frx-tag);
          background: var(--frx-surface-2); box-shadow: 0 -4px 14px var(--frx-shadow); }
        .frx-menu.is-open .frx-menu-menu { display: block; }
        .frx-menu-menu ul { background: transparent; }
        .frx-menu-menu .item-title { font-size: var(--frx-size-name); color: var(--frx-text); }
        .frx-menu-menu .item-title i { color: var(--frx-tag); }
        .frx-menu-head { padding: 8px 15px 4px; font-size: var(--frx-size-note); text-transform: uppercase; color: var(--frx-muted); }
        .frx-menu-bar { white-space: nowrap; }
        .frx-menu-ico { position: relative; display: inline-block; margin-right: 6px; } /* the badge clears the word */
        .frx-menu-ico > .fa-compass { color: var(--frx-tag); }
        .frx-menu-btn .frx-menu-ico { margin-right: 0; }
        .footer-btn-row:has(.frx-menu-btn, .frx-chat-btn) { width: auto; } /* the game's row is sized for its own two buttons */
        @media (min-width: ${PHONE_W + 1}px) { .frx-menu-btn { display: none !important; } }
        .frx-chat-btn > i { color: var(--frx-good); } /* the game's own colour is put on it when its button is there */
        .frx-chat-btn.is-off > i { opacity: .5; }
        @media (max-width: ${CHAT_W - 1}px) { .frx-chat-btn { display: none !important; } } /* the game's own is there */
        .frx-menu-badge { position: absolute; top: -7px; right: -9px; min-width: 16px; height: 16px; padding: 0 3px; box-sizing: border-box;
          border-radius: 8px; font-size: var(--frx-size-small); font-weight: bold; line-height: 16px; text-align: center; }
        .frx-menu-badge.is-warn { background: var(--frx-warn); color: var(--frx-surface-2); }
        .frx-menu-badge.is-ok { background: var(--frx-good); color: var(--frx-surface-2); font-size: 9px; } /* a tick icon, not text */
        .frx-menu-check { padding: 2px 15px 10px; font-size: var(--frx-size-body); border-bottom: 1px solid var(--frx-border-soft); }
        .frx-menu-check.is-ok { color: var(--frx-good); font-weight: bold; }
        .frx-menu-check-n { color: var(--frx-warn); font-weight: bold; }
        ul.frx-menu-check-list { background: transparent; border-bottom: 1px solid var(--frx-border-soft); }
        .frx-menu-check-list .item-title i { color: var(--frx-warn) !important; }
        .frx-menu-check-list .item-inner { flex-wrap: wrap; } /* a name too long for its state: the state drops below */
        .frx-menu-check-list .frx-menu-check-state { font-size: var(--frx-size-note); color: var(--frx-text); white-space: nowrap; margin-left: auto;
          padding-left: 8px; } /* a gap from the name when both fit on one line ("Password Log  Not seen yet") */
        .frx-menu-short { border-bottom: 1px solid var(--frx-border-soft); }
        /* Row height (rowSize): 44 is the game's own; smaller ones set the height and padding, 32 smaller text too. */
        .frx-menu:not([data-row="44"]) .frx-menu-menu li .item-content,
        .frx-menu:not([data-row="44"]) .frx-menu-menu li .item-inner { min-height: var(--frx-menu-row); }
        .frx-menu:not([data-row="44"]) .frx-menu-menu li .item-inner { padding-top: var(--frx-menu-pad); padding-bottom: var(--frx-menu-pad); }
        .frx-menu[data-row="32"] .frx-menu-menu .item-title { font-size: 15px; }
        /* A shop that's closed right now: greyed, with "Closed" on the right. */
        .frx-menu-closed .item-title { opacity: .45; }
        /* Its note reads like a Data check state; a name too long for it puts the note below (as the Data check does). */
        .frx-menu-closed .item-inner { flex-wrap: wrap; }
        .frx-menu-closed .item-after { margin-left: auto; padding-left: 8px; font-size: var(--frx-size-note); color: var(--frx-text); white-space: nowrap; }
        .frx-dbg { position: fixed; inset: 0; z-index: 100001; background: var(--frx-scrim);
          display: flex; align-items: center; justify-content: center; padding: 12px; box-sizing: border-box; }
        .frx-dbg-box { width: 560px; max-width: 100%; max-height: 100%; display: flex; flex-direction: column;
          background: var(--frx-surface-2); color: var(--frx-text); border: 1px solid var(--frx-tag-border); border-radius: 8px;
          box-shadow: 0 4px 14px var(--frx-shadow); font-size: var(--frx-size-body); }
        .frx-dbg-head { display: flex; align-items: center; padding: 10px 12px; font-size: var(--frx-size-name); font-weight: bold;
          border-bottom: 2px solid var(--frx-tag); }
        .frx-dbg-head > i { color: var(--frx-tag); }
        .frx-dbg-x { margin-left: auto; color: var(--frx-muted) !important; padding: 0 4px; }
        .frx-dbg-note { padding: 8px 12px 0; font-size: var(--frx-size-note); color: var(--frx-muted); }
        .frx-dbg-text { margin: 8px 12px; height: 50vh; min-height: 160px; resize: vertical; box-sizing: border-box;
          font: 12px/1.4 ui-monospace, Consolas, monospace; color: var(--frx-text); background: var(--frx-surface);
          border: 1px solid var(--frx-border); border-radius: 6px; padding: 8px; white-space: pre; }
        .frx-dbg-btns { display: flex; gap: 8px; padding: 0 12px 12px; }
        .frx-dbg-btns .button { flex: 1; }
      `,
      init() {
        remindersFrom('menu', () => { // core: asked again after each one and when a setting changes
          const list = [];
          let day = gameDayStart(); // core
          for (let i = 0; i < 8; i++, day = nextGameDay(day)) {
            if (i < 2) {
              const set = opt('menu', 'remind.reset.at');
              const next = nextGameDay(day); // the reset this one is about
              list.push({ key: `reset:${gameDay(next)}`, at: set ? clockAfter(day, set) : next - 15 * 60000, until: set ? 0 : next, title: `Daily reset at ${clockText(next)}`,
                body: 'The game is down for 10 minutes from then.', page: 'index.php', how: remindHow(opt('menu', 'remind.reset')), feature: 'menu' });
            }
            if (campOpen(day)) {
              list.push({ key: `camp:${gameDay(day)}`, at: clockAfter(day, opt('menu', 'remind.camp.at')), title: 'Borgen\'s Camp is open',
                body: 'Borgen\'s Camp is open today, until the daily reset.', page: 'tent.php', how: remindHow(opt('menu', 'remind.camp')), feature: 'menu' });
            }
          }
          return list;
        });
        hideChatWhen(() => chatHidden() && opt('menu', 'place.chat')); // core
        onTapped('.frx-chat-btn', toggleChat); // core
        onWindowChange(() => { const ft = document.querySelector('.frx-menu'); if (ft) rowSize(ft); }); // core
        window.addEventListener('storage', (e) => {
          const ft = document.querySelector('.frx-menu');
          if (ft && featureOn(this) && (!e.key || e.key.startsWith('frx.'))) updateBar(ft);
        });
        document.addEventListener('click', (e) => {
          const ft = document.querySelector('.frx-menu');
          if (!ft || !e.target.closest) return;
          if (e.target.closest('.frx-menu-btn')) {
            e.preventDefault();
            e.stopPropagation();
            fillMenu(ft);
            ft.classList.add('is-open');
            window.myApp.openPanel('left'); // the game's own left menu
            return;
          }
          if (e.target.closest('.frx-menu-bar')) {
            e.preventDefault();
            if (!ft.classList.contains('is-open')) fillMenu(ft);
            ft.classList.toggle('is-open');
            return;
          }
          const el = e.target.closest('[data-frx-place]');
          const place = el && MENU_PLACES.find((p) => p.key === el.dataset.frxPlace);
          if (place && place.open) { e.preventDefault(); place.open(); fillMenu(ft); }
          if (place || !e.target.closest('.frx-menu')) ft.classList.remove('is-open');
        }, true);
      },
      scan() {
        addBar();
        addButton();
        addChatButton();
        const ft = document.querySelector('.frx-menu');
        if (ft) { updateBar(ft); rowSize(ft); }
        if (opt('menu', 'poll')) pollNotice();
      },
    });
  })();
  start();
})();
