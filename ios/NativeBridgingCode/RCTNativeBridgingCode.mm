#import "RCTNativeBridgingCode.h"

@implementation RCTNativeBridgingCode

+ (NSString *)moduleName
{
  return @"NativeBridgingCode";
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
  return std::make_shared<facebook::react::NativeBridgingCodeSpecJSI>(params);
}

- (void)passString:(NSString *)str
           resolve:(RCTPromiseResolveBlock)resolve
            reject:(RCTPromiseRejectBlock)reject
{
  NSLog(@"NativeBridgingCode passString: %@", str);
  resolve(str);
}

- (void)bothClassifyAndCallback:(NSString *)img
                        resolve:(RCTPromiseResolveBlock)resolve
                         reject:(RCTPromiseRejectBlock)reject
{
  NSLog(@"NativeBridgingCode bothClassifyAndCallback: %@", img);
  resolve(img);
}

- (void)makeApiCall:(NSString *)url
            resolve:(RCTPromiseResolveBlock)resolve
             reject:(RCTPromiseRejectBlock)reject
{
  NSURL *requestUrl = [NSURL URLWithString:url];
  if (requestUrl == nil) {
    reject(@"Invalid URL", @"The provided URL is invalid", nil);
    return;
  }

  NSURLSessionDataTask *task = [[NSURLSession sharedSession]
      dataTaskWithURL:requestUrl
    completionHandler:^(NSData * _Nullable data,
                        NSURLResponse * _Nullable response,
                        NSError * _Nullable error) {
      if (error != nil) {
        reject(@"Network Error", error.localizedDescription, error);
        return;
      }

      if (data == nil) {
        reject(@"Data Error", @"Unable to fetch data", nil);
        return;
      }

      NSString *responseString =
          [[NSString alloc] initWithData:data encoding:NSUTF8StringEncoding];
      if (responseString == nil) {
        reject(@"Data Error", @"Unable to parse response", nil);
        return;
      }

      resolve(responseString);
    }];

  [task resume];
}

- (void)showToast:(NSString *)message
{
  NSLog(@"Toast (iOS): %@", message);
}

- (void)examplePayment:(NSString *)strStart
            donationId:(NSString *)donationId
               resolve:(RCTPromiseResolveBlock)resolve
                reject:(RCTPromiseRejectBlock)reject
{
  NSLog(@"NativeBridgingCode examplePayment: %@, %@", strStart, donationId);
  resolve(@[ strStart, donationId ]);
}

- (void)callExampleApi:(NSString *)url
               resolve:(RCTPromiseResolveBlock)resolve
                reject:(RCTPromiseRejectBlock)reject
{
  NSURL *requestUrl = [NSURL URLWithString:url];
  if (requestUrl == nil) {
    resolve(@[ @"Error", @"Invalid URL" ]);
    return;
  }

  NSURLSessionDataTask *task = [[NSURLSession sharedSession]
      dataTaskWithURL:requestUrl
    completionHandler:^(NSData * _Nullable data,
                        NSURLResponse * _Nullable response,
                        NSError * _Nullable error) {
      if (error != nil) {
        resolve(@[ @"Error", error.localizedDescription ]);
        return;
      }

      if (data == nil) {
        resolve(@[ @"Error", @"Unable to fetch data" ]);
        return;
      }

      NSString *responseString =
          [[NSString alloc] initWithData:data encoding:NSUTF8StringEncoding];
      if (responseString == nil) {
        resolve(@[ @"Error", @"Unable to parse response" ]);
        return;
      }

      resolve(@[ @"Success", responseString ]);
    }];

  [task resume];
}

@end
