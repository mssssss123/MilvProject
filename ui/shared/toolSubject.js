export function toolSubject(input, kind) {
    switch (kind) {
        case 'file': {
            const path = input.file_path || input.path || input.image_path || input.file || input.filepath;
            return typeof path === 'string' ? path.split(/[\\/]/).pop() : '';
        }
        case 'skill': return input.skillName || input.skill_name || input.name;
        case 'search': return input.query || input.pattern;
        case 'page': return input.url;
    }
}
