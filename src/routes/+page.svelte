<script>
    import Header from '$lib/components/Header.svelte';
    import Work from '$lib/components/Work.svelte';
    import Projects from '$lib/components/Projects.svelte';
    import Misc from '$lib/components/Misc.svelte';
    import Beliefs from '$lib/components/Beliefs.svelte';
    import Divider from '$lib/components/Divider.svelte';
    import Footer from '$lib/components/Footer.svelte';
</script>


<main class="page">
    <Header />
    <Divider />
    <Work />
    <Divider />
    <!-- 
        <Projects />
        <Divider />
    -->
    <Beliefs />
    <Divider />
    <Misc />
    <Divider />
    <Footer />  
</main>

<style lang="css">
.page{
    display: flex;
    flex-direction: column;
    gap: 1rem;
}
</style>