import * as core from '@actions/core';
import axios from 'axios';

try {
    const urls = core.getMultilineInput('urls', {
        trimWhitespace: true
    });

    var success = true;

    Promise.all(urls.map((url) => {
        return axios.get(url).then((response) => {
            if (response.status > 299) {
                success = false;
            }
        });
    })).then(() => {
        core.setOutput('success', success ? 'true' : 'false');
    })

} catch (error) {
    core.setFailed(true);
}
