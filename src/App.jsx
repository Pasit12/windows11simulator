import React, { useState, useEffect, useCallback } from 'react';
import { 
  Monitor, Cpu, HardDrive, Settings, Download, Usb, Power, 
  CheckCircle, Play, RotateCcw, Award, Loader, ChevronRight,
  Wifi, User, Shield, RefreshCw, Home, ArrowRight, X
} from 'lucide-react';

const Windows11InstallGame = () => {
  const [currentScreen, setCurrentScreen] = useState('boot');
  const [isLoading, setIsLoading] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [bootProgress, setBootProgress] = useState(0);
  const [installProgress, setInstallProgress] = useState(0);
  const [currentTask, setCurrentTask] = useState('');
  const [completedSteps, setCompletedSteps] = useState([]);
  const [userInfo, setUserInfo] = useState({
    region: 'United States',
    keyboard: 'US',
    username: '',
    password: ''
  });

  // Boot Screen Component
  const BootScreen = () => {
    useEffect(() => {
      if (currentScreen === 'boot' && gameStarted) {
        const interval = setInterval(() => {
          setBootProgress(prev => {
            if (prev >= 100) {
              setTimeout(() => setCurrentScreen('bios'), 500);
              return 100;
            }
            return prev + 10;
          });
        }, 300);

        return () => clearInterval(interval);
      }
    }, []);

    return (
      <div className="h-screen bg-black text-white font-mono flex flex-col">
        <div className="bg-blue-600 text-center py-2 text-sm">
          ASUS UEFI BIOS Utility - EZ Mode
        </div>
        
        <div className="flex-1 p-8">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">💻</div>
            <h1 className="text-2xl mb-2">REPUBLIC OF GAMERS</h1>
            <p className="text-gray-400">Press F2 to enter BIOS Setup</p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <h3 className="text-blue-400 mb-4">System Information</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-gray-400">CPU:</div>
                  <div>Intel Core i7-12700K</div>
                </div>
                <div>
                  <div className="text-gray-400">Memory:</div>
                  <div>16 GB DDR4-3200</div>
                </div>
                <div>
                  <div className="text-gray-400">Storage:</div>
                  <div>Samsung SSD 980 PRO 1TB</div>
                </div>
                <div>
                  <div className="text-gray-400">TPM:</div>
                  <div className="text-green-400">2.0 Enabled</div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="text-blue-400 mb-2">Checking Boot Devices...</div>
              <div className="w-full bg-gray-700 rounded-full h-4 mb-4">
                <div 
                  className="bg-blue-500 h-4 rounded-full transition-all duration-300"
                  style={{ width: `${bootProgress}%` }}
                />
              </div>
              <div className="text-sm text-gray-400">{bootProgress}%</div>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 p-4 text-center text-sm">
          <div className="flex justify-center gap-8">
            <span>F2: Setup</span>
            <span>F8: Boot Menu</span>
            <span>F12: Network Boot</span>
          </div>
        </div>
      </div>
    );
  };

  // BIOS Setup Screen
  const BIOSScreen = () => {
    const [biosSettings, setBiosSettings] = useState({
      bootMode: 'Legacy',
      secureboot: false,
      tpm: false,
      bootOrder: ['HDD', 'USB', 'DVD']
    });

    const toggleBootMode = () => {
      setBiosSettings(prev => ({
        ...prev,
        bootMode: prev.bootMode === 'Legacy' ? 'UEFI' : 'Legacy'
      }));
    };

    const toggleSecureBoot = () => {
      setBiosSettings(prev => ({
        ...prev,
        secureboot: !prev.secureboot
      }));
    };

    const toggleTPM = () => {
      setBiosSettings(prev => ({
        ...prev,
        tpm: !prev.tmp
      }));
    };

    const moveUSBToFirst = () => {
      setBiosSettings(prev => ({
        ...prev,
        bootOrder: ['USB', 'HDD', 'DVD']
      }));
    };

    const isReady = biosSettings.bootMode === 'UEFI' && 
                   biosSettings.secureboot && 
                   biosSettings.tpm && 
                   biosSettings.bootOrder[0] === 'USB';

    const saveAndExit = () => {
      if (isReady) {
        setCurrentScreen('usb-boot');
      }
    };

    return (
      <div className="h-screen bg-blue-900 text-white font-mono">
        <div className="bg-blue-700 p-4 flex justify-between">
          <div>ASUS UEFI BIOS Utility - Advanced Mode</div>
          <div>Version 3.20</div>
        </div>

        <div className="flex h-full">
          <div className="w-64 bg-blue-800 p-4">
            <div className="space-y-2">
              <div className="bg-blue-600 p-2 rounded">Main</div>
              <div className="p-2 text-blue-200">Advanced</div>
              <div className="bg-blue-600 p-2 rounded">Boot</div>
              <div className="p-2 text-blue-200">Security</div>
              <div className="p-2 text-blue-200">Save & Exit</div>
            </div>
          </div>

          <div className="flex-1 p-6">
            <h2 className="text-xl mb-6 text-yellow-400">Boot Configuration</h2>
            
            <div className="space-y-6">
              <div className="bg-gray-800 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold">Boot Mode</div>
                    <div className="text-sm text-gray-400">Current: {biosSettings.bootMode}</div>
                  </div>
                  <button
                    onClick={toggleBootMode}
                    className={`px-4 py-2 rounded font-semibold ${
                      biosSettings.bootMode === 'UEFI' 
                        ? 'bg-green-600 text-white' 
                        : 'bg-red-600 text-white'
                    }`}
                  >
                    {biosSettings.bootMode === 'UEFI' ? 'UEFI' : 'Legacy'}
                  </button>
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold">Secure Boot</div>
                    <div className="text-sm text-gray-400">Required for Windows 11</div>
                  </div>
                  <button
                    onClick={toggleSecureBoot}
                    className={`px-4 py-2 rounded font-semibold ${
                      biosSettings.secureboot 
                        ? 'bg-green-600 text-white' 
                        : 'bg-red-600 text-white'
                    }`}
                  >
                    {biosSettings.secureboot ? 'Enabled' : 'Disabled'}
                  </button>
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold">TPM Device</div>
                    <div className="text-sm text-gray-400">Trusted Platform Module 2.0</div>
                  </div>
                  <button
                    onClick={toggleTPM}
                    className={`px-4 py-2 rounded font-semibold ${
                      biosSettings.tpm 
                        ? 'bg-green-600 text-white' 
                        : 'bg-red-600 text-white'
                    }`}
                  >
                    {biosSettings.tpm ? 'Enabled' : 'Disabled'}
                  </button>
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-4">
                <div className="font-semibold mb-3">Boot Priority Order</div>
                <div className="space-y-2">
                  {biosSettings.bootOrder.map((device, index) => (
                    <div key={index} className="flex items-center gap-3 p-2 bg-gray-700 rounded">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-sm">
                        {index + 1}
                      </div>
                      <div className="flex-1">{device} Drive</div>
                      {device === 'USB' && index === 0 && (
                        <div className="text-green-400 text-sm">First</div>
                      )}
                    </div>
                  ))}
                </div>
                {biosSettings.bootOrder[0] !== 'USB' && (
                  <button
                    onClick={moveUSBToFirst}
                    className="mt-3 bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded font-semibold"
                  >
                    Move USB to First
                  </button>
                )}
              </div>
            </div>

            <div className="mt-8 p-4 rounded-lg border-2 border-dashed border-gray-600">
              <div className="text-center">
                <div className="text-lg font-semibold mb-2">
                  {isReady ? (
                    <span className="text-green-400">Ready for Windows 11!</span>
                  ) : (
                    <span className="text-yellow-400">Configuration Incomplete</span>
                  )}
                </div>
                {!isReady && (
                  <div className="text-sm text-gray-400">
                    Please enable UEFI, Secure Boot, TPM, and set USB as first boot device
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="w-64 bg-blue-800 p-4">
            <div className="text-center">
              <div className="text-sm mb-4 text-blue-200">Navigation</div>
              <div className="space-y-2 text-xs text-blue-300">
                <div>↑↓ Select Item</div>
                <div>Enter: Change</div>
                <div>F10: Save & Exit</div>
                <div>Esc: Exit</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-700 p-2 text-center">
          {isReady ? (
            <button
              onClick={saveAndExit}
              className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded font-semibold"
            >
              F10: Save & Exit
            </button>
          ) : (
            <div className="text-blue-200">Configure all settings to continue</div>
          )}
        </div>
      </div>
    );
  };

  // USB Boot Screen
  const USBBootScreen = () => {
    useEffect(() => {
      if (currentScreen === 'usb-boot') {
        const timer = setTimeout(() => {
          setCurrentScreen('windows-setup');
        }, 3000);
        return () => clearTimeout(timer);
      }
    }, []);

    return (
      <div className="h-screen bg-black text-white font-mono flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-6">⟲</div>
          <div className="text-xl mb-4">Booting from USB...</div>
          <div className="flex items-center gap-2 justify-center mb-4">
            <Loader className="animate-spin" size={20} />
            <span>Loading Windows Boot Manager</span>
          </div>
          <div className="text-sm text-gray-400 max-w-md">
            Press any key to boot from CD or DVD...
            <br />
            <span className="text-blue-400">[Starting from USB Drive]</span>
          </div>
        </div>
      </div>
    );
  };

  // Windows Setup Screen
  const WindowsSetupScreen = () => {
    const [step, setStep] = useState('language');

    const nextStep = () => {
      if (step === 'language') setStep('install');
      else if (step === 'install') setCurrentScreen('partition');
    };

    if (step === 'language') {
      return (
        <div className="h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
          <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Monitor className="text-white" size={32} />
              </div>
              <h1 className="text-2xl font-bold text-gray-800">Windows 11 Setup</h1>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Language to install:
                </label>
                <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>English (United States)</option>
                  <option>Spanish (Spain)</option>
                  <option>French (France)</option>
                  <option>German (Germany)</option>
                  <option>Japanese</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time and currency format:
                </label>
                <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>English (United States)</option>
                  <option>Spanish (Spain)</option>
                  <option>French (France)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Keyboard or input method:
                </label>
                <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>US</option>
                  <option>US International</option>
                  <option>United Kingdom</option>
                </select>
              </div>
            </div>

            <button
              onClick={nextStep}
              className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold"
            >
              Next
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
        <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4 shadow-2xl text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Download className="text-white" size={32} />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Install Windows 11</h1>
          
          <div className="text-left bg-gray-50 rounded-lg p-4 mb-6">
            <div className="text-sm text-gray-600 space-y-1">
              <div>• Install drivers and basic features</div>
              <div>• Get security updates</div>
              <div>• Install Windows apps and features</div>
              <div>• Personalize with themes and settings</div>
            </div>
          </div>

          <button
            onClick={nextStep}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-lg font-semibold text-lg"
          >
            Install now
          </button>

          <div className="text-center mt-4">
            <button className="text-blue-600 hover:underline text-sm">
              Repair your computer
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Partition Selection Screen
  const PartitionScreen = () => {
    const [selectedPartition, setSelectedPartition] = useState(0);
    const partitions = [
      { id: 0, name: 'Drive 0 Unallocated Space', size: '476.9 GB', type: 'Unallocated' },
    ];

    const formatAndInstall = () => {
      setCurrentScreen('installation');
    };

    return (
      <div className="h-screen bg-gray-100 p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg h-full flex flex-col">
          <div className="bg-blue-600 text-white p-4 rounded-t-lg">
            <h1 className="text-xl font-semibold">Where do you want to install Windows?</h1>
          </div>

          <div className="flex-1 p-6">
            <div className="mb-6">
              <div className="text-gray-700 mb-4">
                Select the drive where you want to install Windows 11:
              </div>

              <div className="border rounded-lg">
                {partitions.map((partition, index) => (
                  <div
                    key={partition.id}
                    onClick={() => setSelectedPartition(index)}
                    className={`p-4 cursor-pointer border-b last:border-b-0 ${
                      selectedPartition === index ? 'bg-blue-50 border-blue-500' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium">{partition.name}</div>
                        <div className="text-sm text-gray-500">Size: {partition.size}</div>
                        <div className="text-sm text-gray-500">Type: {partition.type}</div>
                      </div>
                      {selectedPartition === index && (
                        <div className="text-blue-600">
                          <CheckCircle size={24} />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <div className="text-yellow-600 text-2xl">⚠️</div>
                <div>
                  <div className="font-medium text-yellow-800">Warning</div>
                  <div className="text-sm text-yellow-700">
                    Windows will be installed on Drive 0. All data on this drive will be deleted.
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-sm text-gray-600">
                Select installation type:
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="radio" name="install-type" defaultChecked className="text-blue-600" />
                  <div>
                    <div className="font-medium">Custom: Install Windows only (advanced)</div>
                    <div className="text-sm text-gray-500">
                      Clean installation - all files, programs, and settings will be removed
                    </div>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 opacity-50">
                  <input type="radio" name="install-type" disabled className="text-blue-600" />
                  <div>
                    <div className="font-medium">Upgrade (not available)</div>
                    <div className="text-sm text-gray-500">
                      Keep your files, settings, and programs
                    </div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gray-50 rounded-b-lg flex justify-between">
            <div className="space-x-2">
              <button className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
                New
              </button>
              <button className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
                Delete
              </button>
              <button className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
                Format
              </button>
            </div>
            <div className="space-x-2">
              <button className="px-6 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400">
                Back
              </button>
              <button
                onClick={formatAndInstall}
                className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Installation Progress Screen
  const InstallationScreen = () => {
    const [currentPhase, setCurrentPhase] = useState(0);
    const phases = [
      { name: 'Copying Windows files', progress: 35 },
      { name: 'Getting files ready for installation', progress: 45 },
      { name: 'Installing features', progress: 65 },
      { name: 'Installing updates', progress: 85 },
      { name: 'Finishing up', progress: 100 }
    ];

    useEffect(() => {
      if (currentScreen === 'installation') {
        const interval = setInterval(() => {
          setInstallProgress(prev => {
            const newProgress = prev + 1;
            
            for (let i = 0; i < phases.length; i++) {
              if (newProgress <= phases[i].progress) {
                setCurrentPhase(i);
                setCurrentTask(phases[i].name);
                break;
              }
            }

            if (newProgress >= 100) {
              setTimeout(() => setCurrentScreen('oobe'), 2000);
              return 100;
            }
            return newProgress;
          });
        }, 100);

        return () => clearInterval(interval);
      }
    }, []);

    return (
      <div className="h-screen bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center text-white">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto mb-8">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-blue-500 rounded-full animate-pulse"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Monitor className="text-blue-400" size={32} />
              </div>
            </div>
          </div>

          <h1 className="text-3xl font-light mb-2">Installing Windows 11</h1>
          <p className="text-blue-200 mb-8">
            Your PC will restart several times. This is normal.
          </p>

          <div className="text-left bg-white/10 rounded-xl p-6 backdrop-blur-sm mb-8">
            <div className="text-4xl font-bold mb-2 text-center">{installProgress}%</div>
            
            <div className="w-full bg-white/20 rounded-full h-3 mb-4">
              <div 
                className="bg-gradient-to-r from-blue-400 to-green-400 h-3 rounded-full transition-all duration-300"
                style={{ width: `${installProgress}%` }}
              />
            </div>

            <div className="text-center text-blue-200">{currentTask}</div>

            <div className="mt-6 space-y-2 text-sm">
              {phases.map((phase, index) => (
                <div key={index} className={`flex items-center gap-2 ${
                  index < currentPhase ? 'text-green-400' : 
                  index === currentPhase ? 'text-blue-300' : 'text-gray-500'
                }`}>
                  {index < currentPhase ? (
                    <CheckCircle size={16} />
                  ) : index === currentPhase ? (
                    <Loader className="animate-spin" size={16} />
                  ) : (
                    <div className="w-4 h-4 border border-gray-500 rounded-full"></div>
                  )}
                  <span>{phase.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-sm text-blue-300">
            Setting up Windows 11 for first use...
          </div>
        </div>
      </div>
    );
  };

  // Out of Box Experience (OOBE)
  const OOBEScreen = () => {
    const [oobeStep, setOOBEStep] = useState('welcome');

    const nextOOBEStep = () => {
      const steps = ['welcome', 'region', 'keyboard', 'network', 'account', 'privacy', 'complete'];
      const currentIndex = steps.indexOf(oobeStep);
      if (currentIndex < steps.length - 1) {
        setOOBEStep(steps[currentIndex + 1]);
      } else {
        setCurrentScreen('desktop');
      }
    };

    useEffect(() => {
      if (oobeStep === 'complete') {
        const timer = setTimeout(() => {
          setCurrentScreen('desktop');
        }, 3000);
        return () => clearTimeout(timer);
      }
    }, [oobeStep]);

    if (oobeStep === 'welcome') {
      return (
        <div className="h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
          <div className="text-center max-w-lg">
            <div className="text-6xl mb-8">👋</div>
            <h1 className="text-4xl font-light mb-4">Hi there</h1>
            <p className="text-xl text-blue-100 mb-12">
              Let's get you all set up with Windows 11
            </p>
            <button
              onClick={nextOOBEStep}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Get started
            </button>
          </div>
        </div>
      );
    }

    if (oobeStep === 'region') {
      return (
        <div className="h-screen bg-white flex items-center justify-center">
          <div className="max-w-md w-full px-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-light text-gray-800 mb-2">Select your country or region</h1>
              <p className="text-gray-600">We'll use this to set up your formats and features</p>
            </div>

            <div className="mb-8">
              <select 
                value={userInfo.region}
                onChange={(e) => setUserInfo({...userInfo, region: e.target.value})}
                className="w-full p-4 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              >
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Canada">Canada</option>
                <option value="Australia">Australia</option>
                <option value="Germany">Germany</option>
                <option value="France">France</option>
                <option value="Japan">Japan</option>
              </select>
            </div>

            <div className="flex justify-between">
              <button className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg">
                Back
              </button>
              <button
                onClick={nextOOBEStep}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (oobeStep === 'keyboard') {
      return (
        <div className="h-screen bg-white flex items-center justify-center">
          <div className="max-w-md w-full px-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-light text-gray-800 mb-2">Is this the right keyboard layout?</h1>
              <p className="text-gray-600">You can add more layouts later</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 mb-8 text-center">
              <div className="text-6xl mb-4">⌨️</div>
              <div className="text-xl font-semibold text-gray-800">{userInfo.keyboard}</div>
              <div className="text-gray-600">Default keyboard layout</div>
            </div>

            <div className="flex justify-between">
              <button 
                onClick={() => setOOBEStep('region')}
                className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Back
              </button>
              <button
                onClick={nextOOBEStep}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (oobeStep === 'network') {
      return (
        <div className="h-screen bg-white flex items-center justify-center">
          <div className="max-w-md w-full px-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-light text-gray-800 mb-2">Let's connect you to a network</h1>
              <p className="text-gray-600">You'll need an internet connection to continue setting up your device</p>
            </div>

            <div className="space-y-3 mb-8">
              <div className="border-2 border-blue-500 rounded-lg p-4 bg-blue-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Wifi className="text-blue-600" size={24} />
                    <div>
                      <div className="font-semibold text-gray-800">MyHome_WiFi_5G</div>
                      <div className="text-sm text-gray-600">Secured • Strong signal</div>
                    </div>
                  </div>
                  <CheckCircle className="text-blue-600" size={20} />
                </div>
              </div>

              <div className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Wifi className="text-gray-400" size={24} />
                  <div>
                    <div className="font-medium text-gray-800">Office_Network</div>
                    <div className="text-sm text-gray-600">Secured • Weak signal</div>
                  </div>
                </div>
              </div>

              <div className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Wifi className="text-gray-400" size={24} />
                  <div>
                    <div className="font-medium text-gray-800">Neighbor_WiFi</div>
                    <div className="text-sm text-gray-600">Secured • Good signal</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <button className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg">
                Back
              </button>
              <button
                onClick={nextOOBEStep}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
              >
                Connect
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (oobeStep === 'account') {
      return (
        <div className="h-screen bg-white flex items-center justify-center">
          <div className="max-w-md w-full px-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="text-white" size={32} />
              </div>
              <h1 className="text-3xl font-light text-gray-800 mb-2">Let's create your account</h1>
              <p className="text-gray-600">Enter your name to get started</p>
            </div>

            <div className="space-y-4 mb-8">
              <div>
                <input
                  type="text"
                  placeholder="Who's going to use this PC?"
                  value={userInfo.username}
                  onChange={(e) => setUserInfo({...userInfo, username: e.target.value})}
                  className="w-full p-4 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                />
              </div>
              
              <div>
                <input
                  type="password"
                  placeholder="Create a password"
                  value={userInfo.password}
                  onChange={(e) => setUserInfo({...userInfo, password: e.target.value})}
                  className="w-full p-4 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-between">
              <button className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg">
                Back
              </button>
              <button
                onClick={nextOOBEStep}
                disabled={!userInfo.username || !userInfo.password}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (oobeStep === 'privacy') {
      return (
        <div className="h-screen bg-white flex items-center justify-center">
          <div className="max-w-lg w-full px-8">
            <div className="text-center mb-8">
              <Shield className="mx-auto text-blue-600 mb-4" size={48} />
              <h1 className="text-3xl font-light text-gray-800 mb-2">Choose privacy settings</h1>
              <p className="text-gray-600">These settings help us provide a better experience</p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">Location</h3>
                    <p className="text-sm text-gray-600">Allow apps to access your location</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">Diagnostics</h3>
                    <p className="text-sm text-gray-600">Send diagnostic data to Microsoft</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">Improve inking & typing</h3>
                    <p className="text-sm text-gray-600">Help improve recognition and suggestions</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">Tailored experiences</h3>
                    <p className="text-sm text-gray-600">Get relevant tips, ads, and recommendations</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <button className="px-6 py-3 text-gray-600 hover:bg-gray-100 rounded-lg">
                Back
              </button>
              <button
                onClick={nextOOBEStep}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (oobeStep === 'complete') {
      return (
        <div className="h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center text-white">
          <div className="text-center">
            <div className="relative mb-8">
              <div className="w-32 h-32 border-4 border-white/30 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Loader className="animate-spin text-white" size={32} />
                </div>
              </div>
            </div>
            <h1 className="text-4xl font-light mb-4">Getting everything ready...</h1>
            <p className="text-blue-200 text-lg">
              We're setting up your account and installing your apps
            </p>
          </div>
        </div>
      );
    }
  };

  // Windows 11 Desktop
  const DesktopScreen = () => {
    const [showStartMenu, setShowStartMenu] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
      const timer = setInterval(() => {
        setCurrentTime(new Date());
      }, 1000);
      return () => clearInterval(timer);
    }, []);

    return (
      <div className="h-screen relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          }}
        >
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-20 w-64 h-64 bg-blue-400 rounded-full blur-3xl"></div>
            <div className="absolute bottom-32 right-32 w-96 h-96 bg-purple-400 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-400 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
          </div>
        </div>

        <div className="absolute top-8 left-8 space-y-6">
          <div className="flex flex-col items-center cursor-pointer group">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-700 transition-colors">
              <HardDrive className="text-white" size={24} />
            </div>
            <div className="text-white text-xs mt-1 text-center">This PC</div>
          </div>
          
          <div className="flex flex-col items-center cursor-pointer group">
            <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center group-hover:bg-yellow-600 transition-colors">
              <div className="text-white font-bold text-lg">📁</div>
            </div>
            <div className="text-white text-xs mt-1 text-center">Documents</div>
          </div>
        </div>

        {showStartMenu && (
          <div className="absolute bottom-16 left-4 w-80 h-96 bg-white/95 backdrop-blur-lg rounded-xl shadow-2xl border border-white/20">
            <div className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <User className="text-white" size={20} />
                </div>
                <div>
                  <div className="font-semibold text-gray-800">{userInfo.username || 'User'}</div>
                  <div className="text-sm text-gray-600">Local account</div>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-sm font-semibold text-gray-700 mb-2">Pinned</div>
                <div className="grid grid-cols-6 gap-2">
                  {[
                    { name: 'Edge', icon: '🌐', color: 'bg-blue-500' },
                    { name: 'Store', icon: '🛍️', color: 'bg-green-500' },
                    { name: 'Photos', icon: '📷', color: 'bg-yellow-500' },
                    { name: 'Calculator', icon: '🧮', color: 'bg-gray-600' },
                    { name: 'Settings', icon: '⚙️', color: 'bg-gray-700' },
                    { name: 'Mail', icon: '📧', color: 'bg-blue-600' }
                  ].map((app, index) => (
                    <div key={index} className="flex flex-col items-center cursor-pointer group">
                      <div className={`w-10 h-10 ${app.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <span className="text-white text-lg">{app.icon}</span>
                      </div>
                      <div className="text-xs text-gray-700 text-center mt-1">{app.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <div className="text-sm font-semibold text-gray-700 mb-2">Recommended</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-lg cursor-pointer">
                    <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                      <span className="text-white text-sm">📄</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Welcome.txt</div>
                      <div className="text-xs text-gray-500">Recently added</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-50 rounded-b-xl">
              <div className="flex justify-between">
                <button className="flex items-center gap-2 px-3 py-2 hover:bg-gray-200 rounded-lg text-sm">
                  <User size={16} />
                  Account
                </button>
                <button className="flex items-center gap-2 px-3 py-2 hover:bg-gray-200 rounded-lg text-sm">
                  <Power size={16} />
                  Power
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 h-12 bg-black/80 backdrop-blur-lg flex items-center justify-between px-4">
          <button 
            onClick={() => setShowStartMenu(!showStartMenu)}
            className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
          >
            <Home className="text-white" size={20} />
          </button>

          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center cursor-pointer hover:bg-orange-600 transition-colors">
              <span className="text-white text-lg">🦊</span>
            </div>
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center cursor-pointer hover:bg-blue-600 transition-colors">
              <span className="text-white text-lg">🌐</span>
            </div>
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center cursor-pointer hover:bg-green-700 transition-colors">
              <span className="text-white text-lg">📁</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-white text-sm">
            <div className="flex items-center gap-2">
              <Wifi size={16} />
              <div className="w-4 h-3 bg-white rounded-sm"></div>
            </div>
            <div className="text-right">
              <div>{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
              <div className="text-xs">{currentTime.toLocaleDateString()}</div>
            </div>
          </div>
        </div>

        <div className="absolute top-8 right-8 bg-green-500 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3 animate-pulse">
          <CheckCircle size={24} />
          <div>
            <div className="font-semibold">Installation Complete!</div>
            <div className="text-sm">Windows 11 is ready to use</div>
          </div>
        </div>
      </div>
    );
  };

  if (!gameStarted) {
    return (
      <div className="h-screen bg-gradient-to-br from-blue-900 via-purple-800 to-indigo-900 flex items-center justify-center">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 max-w-4xl w-full mx-4 text-center shadow-2xl border border-white/20">
          <div className="text-8xl mb-6">🖥️</div>
          <h1 className="text-5xl font-bold text-white mb-4">
            “ITech Computer technician Game”
          </h1>
          <p className="text-xl text-blue-200 mb-8">
            Learn Windows 11 installation through real experience
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white/10 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">⚙️</div>
              <div className="text-white font-semibold">BIOS Setup</div>
              <div className="text-blue-200 text-sm">UEFI Configuration</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">💽</div>
              <div className="text-white font-semibold">Partitioning</div>
              <div className="text-blue-200 text-sm">Disk Management</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">⏳</div>
              <div className="text-white font-semibold">Installation</div>
              <div className="text-blue-200 text-sm">System Install</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">👤</div>
              <div className="text-white font-semibold">Setup</div>
              <div className="text-blue-200 text-sm">User Configuration</div>
            </div>
          </div>

         

          <button
            onClick={() => setGameStarted(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-12 py-4 rounded-xl font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center gap-3 mx-auto"
          >
            <Play size={24} />
            Start Installation Simulator
          </button>

          <div className="mt-6 text-sm text-blue-300">
            Click to begin the Windows 11 installation simulation
          </div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'desktop') {
    return (
      <div className="relative">
        <DesktopScreen />
        
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-lg mx-4 text-center shadow-2xl">
            <div className="text-6xl mb-4">🎉</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Congratulations!</h1>
            <p className="text-xl text-gray-600 mb-6">
              You've successfully installed Windows 11!
            </p>

            <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
              <h3 className="font-semibold text-green-800 mb-2">✅ Steps You Learned:</h3>
              <div className="text-sm text-green-700 text-left space-y-1">
                <div>• Configure BIOS/UEFI and Secure Boot</div>
                <div>• Select and manage partitions</div>
                <div>• Install Windows 11</div>
                <div>• Complete OOBE and user setup</div>
                <div>• Navigate Windows 11 Desktop</div>
              </div>
            </div>

            <div className="flex gap-3 justify-center">
              <button
                onClick={() => {
                  setGameStarted(false);
                  setCurrentScreen('boot');
                  setBootProgress(0);
                  setInstallProgress(0);
                  setUserInfo({
                    region: 'United States',
                    keyboard: 'US',
                    username: '',
                    password: ''
                  });
                }}
                className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2"
              >
                <RotateCcw size={18} />
                Play Again
              </button>
              
              <button
                onClick={() => {
                  const modal = document.querySelector('.absolute.inset-0.bg-black\\/50');
                if (modal) modal.style.display = 'none';
                }}
                className="bg-gradient-to-r from-blue-500 to-green-600 hover:from-blue-600 hover:to-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2"
              >
                <Monitor size={18} />
                Explore Desktop
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const screens = {
    'boot': <BootScreen />,
    'bios': <BIOSScreen />,
    'usb-boot': <USBBootScreen />,
    'windows-setup': <WindowsSetupScreen />,
    'partition': <PartitionScreen />,
    'installation': <InstallationScreen />,
    'oobe': <OOBEScreen />,
    'desktop': <DesktopScreen />
  };

  return screens[currentScreen] || <BootScreen />;
};

export default Windows11InstallGame;