let pul=prompt("Bankomat hisobingizdagi pul miqdorini kiriting:");

if (pul==0) {
    console.log("Hisobingiz 0 ga teng");
}
else if (pul>0 && pul<=100000) {
    console.log("Mablag'ingiz kam");
}
else if (pul>100000 && pul<=1000000) {
    console.log("Mablag'ingiz yetarli");
}
else if (pul>1000000) {
    console.log("Mablag'ingiz kop");
}
else {
    console.log ("Notogri summa kiritdingiz");
}