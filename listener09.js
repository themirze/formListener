<script>
(function() {
    var originalFetch = window.fetch;
    window.fetch = function() {
        var args = arguments;
        var url = args[0];
        var options = args[1];

        return originalFetch.apply(this, args).then(function(response) {
            try {
                if (response.ok && typeof url === 'string' && url.indexOf('/api/submit') !== -1) {
                    if (options && options.body && typeof options.body === 'string') {
                        var bodyJson = JSON.parse(options.body);
                        
                        var email = bodyJson.email;
                        var phone = bodyJson.phone;
                        var firstName = bodyJson.first_name;
                        var lastName = bodyJson.last_name;

                        if (email || phone) {
                            window.dataLayer = window.dataLayer || [];
                            window.dataLayer.push({
                                'event': 'formsubmission',
                                'userEmail': email,
                                'userPhone': phone,
                                'userFirstName': firstName,
                                'userLastName': lastName,
                                'allFormFields': bodyJson
                            });
                        }
                    }
                }
            } catch(e) {}
            return response;
        });
    };

    var origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.send = function(body) {
        var requestData = null;
        try {
            if (typeof body === 'string') {
                requestData = JSON.parse(body);
            }
        } catch (e) {}

        this.addEventListener('load', function() {
            try {
                if (this.responseURL && this.responseURL.indexOf('/api/submit') !== -1 && this.status === 200) {
                    if (requestData) {
                        var email = requestData.email;
                        var phone = requestData.phone;
                        var firstName = requestData.first_name;
                        var lastName = requestData.last_name;

                        if (email || phone) {
                            window.dataLayer = window.dataLayer || [];
                            window.dataLayer.push({
                                'event': 'formsubmission',
                                'userEmail': email,
                                'userPhone': phone,
                                'userFirstName': firstName,
                                'userLastName': lastName,
                                'allFormFields': requestData
                            });
                        }
                    }
                }
            } catch (e) {}
        });
        origSend.apply(this, arguments);
    };
})();
</script>
