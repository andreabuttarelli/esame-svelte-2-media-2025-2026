import { supabase } from "$lib/supabaseClient";

export const load = async ({params}) => {
    console.log(params.slug);
    let { data, error } = await supabase
            .from('temp_projects')
            .select('*')
            .eq('id', params.slug)
            .single();
    return {
        projectID: params.slug,
        project: data,
        error: error,
    }
}