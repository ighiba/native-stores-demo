#import "NativeAppModule.h"
#import "NativeStoresDemo-Swift.h"
#import "TasksStore.h"

@implementation NativeStoresDemo
RCT_EXPORT_MODULE()

- (void)saveTask:(JS::NativeNativeStoresDemo::Task &)task {
  SaveTask(task);
}

- (void)removeTask:(nonnull NSString *)taskId {
  RemoveTask(taskId);
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
    return std::make_shared<facebook::react::NativeNativeStoresDemoSpecJSI>(params);
}

@end
