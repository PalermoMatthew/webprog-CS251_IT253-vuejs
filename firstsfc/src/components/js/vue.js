<script>
export default {
    data() {
        return {
            selectedImage: null
        }
    },

    methods: {
        openImage(image) {
            this.selectedImage = image;
        },

        closeImage() {
            this.selectedImage = null;
        }
    }
}
</script>