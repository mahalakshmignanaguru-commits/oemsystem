// exam.js

navigator.mediaDevices
.getUserMedia({
    video: true
})
.then((stream) => {

    document
    .getElementById("webcam")
    .srcObject = stream;
});