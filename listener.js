<script>
(function() {
    var originalFetch = window.fetch;
    window.fetch = function() {
        var args = arguments;
        var url = args[0];
        var options = args[1];

        return originalFetch.apply(this, args).then(function(response) {
            try {
                if (response.ok && typeof url === 'string' && url.indexOf('/queue/add') !== -1) {
                    if (options && options.body && options.body instanceof FormData) {
                        var allData = {};
                        options.body.forEach(function(value, key) {
                            allData[key] = value;
                        });
                        
                        var email = allData['fields[296620_3][243186]'];
                        var phone = allData['fields[296618_1][243174]'];
                        var name = allData['fields[name_1]'];
                        
                        if (email || phone) {
                            window.dataLayer = window.dataLayer || [];
                            window.dataLayer.push({
                                'event': 'formsubmission',
                                'userEmail': email,
                                'userPhone': phone,
                                'userName': name,
                                'allFormFields': allData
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
        var allData = {};
        try {
            if (body instanceof FormData) {
                body.forEach(function(value, key) {
                    allData[key] = value;
                });
            }
        } catch (e) {}

        this.addEventListener('load', function() {
            try {
                if (this.responseURL && this.responseURL.indexOf('/queue/add') !== -1 && this.status === 200) {
                    var email = allData['fields[296620_3][243186]'];
                    var phone = allData['fields[296618_1][243174]'];
                    var name = allData['fields[name_1]'];

                    if (email || phone) {
                        window.dataLayer = window.dataLayer || [];
                        window.dataLayer.push({
                            'event': 'formsubmission',
                            'userEmail': email,
                            'userPhone': phone,
                            'userName': name,
                            'allFormFields': allData
                        });
                    }
                }
            } catch (e) {}
        });
        origSend.apply(this, arguments);
    };
})();
</script>
